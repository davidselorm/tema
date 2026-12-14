import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ArchivePhoto } from '../../data/mediaArchive';
import { detectWebGLSupport, isCompactMobileViewport, prefersReducedMotion } from '../../lib/imagePreload';

gsap.registerPlugin(ScrollTrigger);

interface ThreePhotoCorridorProps {
  photos: ArchivePhoto[];
  headlines: string[];
  eyebrow: string;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}

class CorridorErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const PLATE_VERT = /* glsl */ `
  uniform float uVelocity;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float bend = sin(uv.y * 3.14159) * clamp(uVelocity, -0.35, 0.35) * 0.28;
    pos.z += bend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const PLATE_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uFocus;
  varying vec2 vUv;
  void main() {
    vec3 col = texture2D(uMap, vUv).rgb;
    // Deep Ocean atmospheric dim for distant frames, photometrically crisp in focal plane
    vec3 deepOcean = vec3(0.008, 0.028, 0.048);
    col = mix(col * 0.38 + deepOcean * 0.35, col, uFocus);
    // Subtle hairline Champagne Gold border on focused plate
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float border = 1.0 - step(0.004, min(edgeX, edgeY));
    col = mix(col, vec3(0.58, 0.40, 0.16), border * 0.65 * uFocus);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

interface PlateNodeProps {
  url: string;
  position: [number, number, number];
  rotationY: number;
  aspect: number;
  index: number;
  scrollRef: MutableRefObject<number>;
  velocityRef: MutableRefObject<number>;
  total: number;
}

function CorridorPlate({
  url,
  position,
  rotationY,
  aspect,
  index,
  scrollRef,
  velocityRef,
  total,
}: PlateNodeProps) {
  const { gl } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const placeholder = useMemo(() => {
    const tex = new THREE.DataTexture(new Uint8Array([16, 42, 58, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const uniforms = useMemo(
    () => ({
      uMap: { value: placeholder as THREE.Texture },
      uFocus: { value: index === 0 ? 1 : 0.35 },
      uVelocity: { value: 0 },
    }),
    [placeholder, index],
  );

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let disposed = false;
    let loadedTex: THREE.Texture | null = null;
    loader.load(url, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;
      loadedTex = tex;
      uniforms.uMap.value = tex;
    });
    return () => {
      disposed = true;
      loadedTex?.dispose();
      placeholder.dispose();
    };
  }, [url, gl, uniforms, placeholder]);

  const width = Math.min(5.2, Math.max(3.4, 3.2 * aspect));
  const height = width / Math.max(0.75, Math.min(2.1, aspect));

  useFrame((state) => {
    const targetIdx = scrollRef.current * Math.max(1, total - 1);
    const dist = Math.abs(targetIdx - index);
    const focus = Math.max(0.28, 1 - dist * 0.72);

    if (matRef.current) {
      matRef.current.uniforms.uFocus.value += (focus - matRef.current.uniforms.uFocus.value) * 0.1;
      matRef.current.uniforms.uVelocity.value +=
        (velocityRef.current - matRef.current.uniforms.uVelocity.value) * 0.12;
    }

    if (meshRef.current) {
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.65 + index * 1.4) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={[width, height, 24, 16]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={PLATE_VERT}
        fragmentShader={PLATE_FRAG}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function CorridorScene({
  photos,
  scrollRef,
  velocityRef,
}: {
  photos: ArchivePhoto[];
  scrollRef: MutableRefObject<number>;
  velocityRef: MutableRefObject<number>;
}) {
  const { camera } = useThree();
  const smoothScroll = useRef(0);

  const spacing = 5.6;
  const placements = useMemo(
    () =>
      photos.map((p, idx) => ({
        photo: p,
        x: idx % 2 === 0 ? -0.58 : 0.58,
        y: idx % 2 === 0 ? 0.12 : -0.06,
        z: -idx * spacing,
        rotY: idx % 2 === 0 ? 0.12 : -0.12,
        aspect: p.width / Math.max(1, p.height),
      })),
    [photos],
  );

  // Subtle architectural Atlantic Blue corridor floor guide lines
  const floorGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const maxZ = -(photos.length * spacing + 4);
    for (let x = -6; x <= 6; x += 2) {
      pts.push(new THREE.Vector3(x, -2.15, 6), new THREE.Vector3(x, -2.15, maxZ));
    }
    for (let z = 4; z >= maxZ; z -= 2.8) {
      pts.push(new THREE.Vector3(-6, -2.15, z), new THREE.Vector3(6, -2.15, z));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [photos.length]);

  useEffect(() => {
    return () => floorGeo.dispose();
  }, [floorGeo]);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    const damp = 1 - Math.exp(-dt * 6.5);
    const prev = smoothScroll.current;
    smoothScroll.current += (scrollRef.current - smoothScroll.current) * damp;
    velocityRef.current = (smoothScroll.current - prev) * 42;

    const totalSpan = Math.max(1, photos.length - 1) * spacing;
    const camZ = 4.65 - smoothScroll.current * totalSpan;

    // Gentle serpentine glide aligning camera smoothly with each floating architectural plate
    const scaled = smoothScroll.current * Math.max(1, photos.length - 1);
    const idxA = Math.min(placements.length - 1, Math.floor(scaled));
    const idxB = Math.min(placements.length - 1, idxA + 1);
    const frac = scaled - idxA;
    const ease = frac * frac * (3 - 2 * frac);

    const targetX =
      (placements[idxA]?.x ?? 0) * (1 - ease) + (placements[idxB]?.x ?? 0) * ease;
    const targetRotY =
      -((placements[idxA]?.rotY ?? 0) * (1 - ease) + (placements[idxB]?.rotY ?? 0) * ease) * 0.45;

    camera.position.set(targetX * 0.62, 0.14, camZ);
    camera.rotation.set(-0.02, targetRotY, 0);
  });

  return (
    <>
      <fog attach="fog" args={['#080B10', 4.5, 16.5]} />
      <lineSegments geometry={floorGeo}>
        <lineBasicMaterial color="#176080" transparent opacity={0.22} />
      </lineSegments>

      {placements.map((item, idx) => (
        <CorridorPlate
          key={item.photo.id}
          url={item.photo.src}
          position={[item.x, item.y, item.z]}
          rotationY={item.rotY}
          aspect={item.aspect}
          index={idx}
          scrollRef={scrollRef}
          velocityRef={velocityRef}
          total={photos.length}
        />
      ))}
    </>
  );
}

export function ThreePhotoCorridor({
  photos,
  headlines,
  eyebrow,
  onInspectPhoto,
}: ThreePhotoCorridorProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const velocityRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [useWebGL, setUseWebGL] = useState(false);

  useEffect(() => {
    setUseWebGL(
      detectWebGLSupport() && !prefersReducedMotion() && !isCompactMobileViewport(),
    );
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '400px 0px 400px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !useWebGL) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollRef.current = self.progress;
        const idx = Math.min(
          photos.length - 1,
          Math.round(self.progress * Math.max(1, photos.length - 1)),
        );
        setActiveIdx((prev) => (prev === idx ? prev : idx));
      },
    });

    return () => trigger.kill();
  }, [photos.length, useWebGL]);

  // Tailored Mobile / Reduced-Motion Lightweight Touch Gallery
  if (!useWebGL) {
    return (
      <div className="mx-auto max-w-[1440px] space-y-6 px-5 py-10 sm:px-10">
        {photos.map((photo, idx) => (
          <figure
            key={photo.id}
            onClick={() => onInspectPhoto(photo, photos)}
            className="group cursor-pointer overflow-hidden border border-[#F4F1E9]/12 bg-[#080B10]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="cinema-plate h-full w-full object-cover group-hover:scale-105"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-[#F4F1E9]/10 px-4 py-3.5">
              <div>
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#C7A66A]">
                  0{idx + 1} / 0{photos.length} · {photo.locationLabel}
                </p>
                <p className="font-editorial mt-1 text-lg text-[#F4F1E9]">
                  {headlines[idx] ?? photo.title}
                </p>
              </div>
              <span className="font-mono-spatial shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#A5ADB5]">
                Inspect ↗
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  const activePhoto = photos[activeIdx] ?? photos[0];
  const activeHeadline = headlines[activeIdx] ?? activePhoto?.title ?? '';

  return (
    <div
      ref={trackRef}
      style={{ height: `${Math.max(280, photos.length * 82)}vh` }}
      className="relative w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080B10]">
        {/* Deep Ocean radial atmospheric glow behind 3D canvas */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(23,96,128,0.22)_0%,rgba(16,42,58,0.12)_45%,rgba(8,11,16,0.98)_100%)]"
          aria-hidden="true"
        />

        <CorridorErrorBoundary
          fallback={
            <img
              src={activePhoto?.src}
              alt={activePhoto?.alt}
              className="cinema-plate h-full w-full object-cover opacity-80"
            />
          }
        >
          <Canvas
            dpr={[1, 1.5]}
            frameloop={inView ? 'always' : 'never'}
            camera={{ position: [0, 0.14, 4.65], fov: 46, near: 0.1, far: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="h-full w-full"
          >
            <CorridorScene photos={photos} scrollRef={scrollRef} velocityRef={velocityRef} />
          </Canvas>
        </CorridorErrorBoundary>

        {/* Top Spatial Telemetry */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-10 mx-auto flex max-w-[1480px] items-center justify-between px-6 sm:px-12">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
            {eyebrow} · 3D DEPTH CORRIDOR
          </p>
          <span className="font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#A5ADB5]">
            THREE.JS WEBGL · SCROLL TO TRAVEL FORWARD
          </span>
        </div>

        {/* Bottom Editorial Caption & Direct Lightbox Trigger */}
        {activePhoto && (
          <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1480px] flex-wrap items-end justify-between gap-6 px-6 pb-10 sm:px-12 sm:pb-12">
            <div key={activePhoto.id} className="max-w-2xl animate-[fadeIn_0.45s_ease-out]">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C7A66A]">
                PLATE 0{activeIdx + 1} / 0{photos.length} · {activePhoto.locationLabel}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-normal leading-tight text-[#F4F1E9] sm:text-4xl">
                {activeHeadline}
              </h3>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#A5ADB5] sm:text-sm">
                {activePhoto.caption}
              </p>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-1.5">
                {photos.map((p, idx) => (
                  <span
                    key={p.id}
                    className={`block h-[2px] transition-all duration-300 ${
                      idx === activeIdx ? 'w-9 bg-[#C7A66A]' : 'w-3 bg-[#F4F1E9]/25'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onInspectPhoto(activePhoto, photos)}
                className="border border-[#C7A66A]/65 bg-[#080B10]/70 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#F4F1E9] backdrop-blur-md transition-colors hover:bg-[#C7A66A] hover:text-[#080B10]"
                data-cursor="VIEW"
              >
                Inspect Plate ↗
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
