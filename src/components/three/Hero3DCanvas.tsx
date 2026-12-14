import { Component, useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  imageUrls: [string, string, string];
  scrollProgressRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<{ x: number; y: number }>;
  active: boolean;
  onReady?: () => void;
}

class CanvasErrorBoundary extends Component<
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

const VERTEX_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle widescreen anamorphic cyclorama bend — architectural, zero distortion
    float nx = (uv.x - 0.5) * 2.0;
    float ny = (uv.y - 0.5) * 2.0;
    float radial = nx * nx + ny * ny;

    // Gentle optical breathing + smooth flattening as camera descends
    float curve = (0.34 - uProgress * 0.16) * (nx * nx);
    float microWave = sin(uv.x * 3.14159 + uTime * 0.25) * cos(uv.y * 3.14159 + uTime * 0.18) * 0.035;
    pos.z += curve + microWave - radial * 0.04;

    vElevation = curve + microWave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTex0;
  uniform sampler2D uTex1;
  uniform sampler2D uTex2;
  uniform vec2 uTex0Size;
  uniform vec2 uTex1Size;
  uniform vec2 uTex2Size;
  uniform vec2 uPlaneSize;
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  vec2 coverUv(vec2 uv, vec2 imgSize, vec2 boxSize) {
    float boxAspect = boxSize.x / max(boxSize.y, 0.001);
    float imgAspect = imgSize.x / max(imgSize.y, 0.001);
    vec2 scale = vec2(1.0);
    if (imgAspect > boxAspect) {
      scale.x = boxAspect / imgAspect;
    } else {
      scale.y = imgAspect / boxAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    // Subtle optical zoom per scroll act
    float zoom0 = mix(1.12, 1.0, smoothstep(0.0, 0.42, uProgress));
    float zoom1 = mix(1.10, 1.0, smoothstep(0.32, 0.74, uProgress));
    float zoom2 = mix(1.12, 1.0, smoothstep(0.68, 1.0, uProgress));

    vec2 drift = uMouse * 0.012;
    vec2 uv0 = coverUv((vUv - 0.5) / zoom0 + 0.5 + drift, uTex0Size, uPlaneSize);
    vec2 uv1 = coverUv((vUv - 0.5) / zoom1 + 0.5 + drift * 0.85, uTex1Size, uPlaneSize);
    vec2 uv2 = coverUv((vUv - 0.5) / zoom2 + 0.5 + drift * 0.75, uTex2Size, uPlaneSize);

    vec3 col0 = texture2D(uTex0, uv0).rgb;
    vec3 col1 = texture2D(uTex1, uv1).rgb;
    vec3 col2 = texture2D(uTex2, uv2).rgb;

    // Act 1 -> Act 2: Angled optical shutter wipe across Atlantic Blue seam (0% edge bleed at rest)
    float wipe1Edge = mix(-0.18, 1.18, smoothstep(0.34, 0.58, uProgress));
    float diag1 = vUv.x * 0.88 + vUv.y * 0.12;
    float mask1 = smoothstep(wipe1Edge - 0.14, wipe1Edge + 0.04, 1.0 - diag1);
    float seam1 = exp(-pow((1.0 - diag1 - wipe1Edge) * 14.0, 2.0)) * smoothstep(0.34, 0.42, uProgress) * (1.0 - smoothstep(0.52, 0.58, uProgress));

    vec3 stage12 = mix(col0, col1, 1.0 - mask1);
    stage12 += vec3(0.06, 0.24, 0.36) * seam1 * 0.32;

    // Act 2 -> Act 3: Rising maritime horizon curtain into Port of Tema (0% edge bleed at rest)
    float wipe2Edge = mix(-0.16, 1.16, smoothstep(0.68, 0.90, uProgress));
    float mask2 = smoothstep(wipe2Edge - 0.12, wipe2Edge + 0.04, vUv.y);
    float seam2 = exp(-pow((vUv.y - wipe2Edge) * 16.0, 2.0)) * smoothstep(0.68, 0.75, uProgress) * (1.0 - smoothstep(0.84, 0.90, uProgress));

    vec3 finalCol = mix(stage12, col2, 1.0 - mask2);
    finalCol += vec3(0.62, 0.48, 0.26) * seam2 * 0.24;

    // Cinematic Midnight Black & Deep Ocean atmospheric grading + vignette (linear space)
    float dist = distance(vUv, vec2(0.5, 0.48));
    float vig = smoothstep(0.98, 0.28, dist);
    vec3 oceanTint = vec3(0.008, 0.025, 0.045);
    finalCol = mix(oceanTint, finalCol, mix(0.72, 1.0, vig));

    // Top & bottom editorial readability fade (preserves crisp photographic center)
    float bottomShade = smoothstep(0.0, 0.36, vUv.y);
    float topShade = smoothstep(1.0, 0.74, vUv.y);
    finalCol *= mix(0.28, 1.0, bottomShade) * mix(0.52, 1.0, topShade);

    gl_FragColor = vec4(finalCol, 1.0);
    #include <colorspace_fragment>
  }
`;

function HeroCinemaScene({
  imageUrls,
  scrollProgressRef,
  mouseRef,
  onReady,
}: Omit<Hero3DCanvasProps, 'active'>) {
  const { viewport, camera, gl } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const meridianGroupRef = useRef<THREE.Group>(null);
  const smoothProgress = useRef(0);
  const smoothMouse = useRef({ x: 0, y: 0 });
  const readyFired = useRef(false);

  // Build crisp 1x1 Midnight Black fallback textures immediately, then stream 4K plates cleanly
  const placeholderTex = useMemo(() => {
    const data = new Uint8Array([8, 11, 16, 255]);
    const t = new THREE.DataTexture(data, 1, 1);
    t.needsUpdate = true;
    return t;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTex0: { value: placeholderTex as THREE.Texture },
      uTex1: { value: placeholderTex as THREE.Texture },
      uTex2: { value: placeholderTex as THREE.Texture },
      uTex0Size: { value: new THREE.Vector2(1920, 1080) },
      uTex1Size: { value: new THREE.Vector2(1920, 1080) },
      uTex2Size: { value: new THREE.Vector2(1920, 1080) },
      uPlaneSize: { value: new THREE.Vector2(16, 9) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [placeholderTex],
  );

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    const loaded: THREE.Texture[] = [];
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    let cancelled = false;

    imageUrls.forEach((url, idx) => {
      loader.load(url, (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        loaded.push(tex);

        const w = (tex.image as HTMLImageElement)?.naturalWidth || 1920;
        const h = (tex.image as HTMLImageElement)?.naturalHeight || 1080;

        if (idx === 0) {
          uniforms.uTex0.value = tex;
          uniforms.uTex0Size.value.set(w, h);
          if (!readyFired.current) {
            readyFired.current = true;
            onReady?.();
          }
        } else if (idx === 1) {
          uniforms.uTex1.value = tex;
          uniforms.uTex1Size.value.set(w, h);
        } else {
          uniforms.uTex2.value = tex;
          uniforms.uTex2Size.value.set(w, h);
        }
      });
    });

    return () => {
      cancelled = true;
      loaded.forEach((t) => t.dispose());
    };
  }, [imageUrls, gl, uniforms, onReady]);

  // Architectural Prime Meridian 00°00′E + Latitude 05°38′N precision line lattice
  const { meridianGeo, gridGeo } = useMemo(() => {
    const mPts = [
      new THREE.Vector3(0, -6.5, 0.8),
      new THREE.Vector3(0, 6.5, 0.8),
      new THREE.Vector3(-0.18, 0, 0.8),
      new THREE.Vector3(0.18, 0, 0.8),
    ];
    const mGeo = new THREE.BufferGeometry().setFromPoints(mPts);

    const gPts: THREE.Vector3[] = [];
    for (let i = -3; i <= 3; i++) {
      const y = i * 1.35;
      gPts.push(new THREE.Vector3(-8.5, y, 0.55), new THREE.Vector3(8.5, y, 0.55));
    }
    for (let j = -5; j <= 5; j++) {
      if (j === 0) continue;
      const x = j * 1.6;
      gPts.push(new THREE.Vector3(x, -5.2, 0.55), new THREE.Vector3(x, 5.2, 0.55));
    }
    const gGeo = new THREE.BufferGeometry().setFromPoints(gPts);
    return { meridianGeo: mGeo, gridGeo: gGeo };
  }, []);

  useEffect(() => {
    return () => {
      meridianGeo.dispose();
      gridGeo.dispose();
      placeholderTex.dispose();
    };
  }, [meridianGeo, gridGeo, placeholderTex]);

  // Oversize plane slightly so 3D camera descent/pan never reveals edges
  const planeW = Math.max(viewport.width * 1.36, 12);
  const planeH = Math.max(viewport.height * 1.36, 7.5);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const damp = 1 - Math.exp(-dt * 6.5);

    smoothProgress.current += (scrollProgressRef.current - smoothProgress.current) * damp;
    smoothMouse.current.x += (mouseRef.current.x - smoothMouse.current.x) * damp;
    smoothMouse.current.y += (mouseRef.current.y - smoothMouse.current.y) * damp;

    const p = smoothProgress.current;
    const mx = smoothMouse.current.x;
    const my = smoothMouse.current.y;

    if (matRef.current) {
      matRef.current.uniforms.uProgress.value = p;
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      matRef.current.uniforms.uMouse.value.set(mx, my);
      matRef.current.uniforms.uPlaneSize.value.set(planeW, planeH);
    }

    // Genuine 3D camera descent: elevated overview -> architectural horizon glide -> deep-water push
    const targetZ = 5.45 - p * 1.18;
    const targetY = (1 - Math.min(1, p * 2.2)) * 0.28 + my * 0.14;
    const targetX = Math.sin(p * Math.PI) * 0.28 + mx * 0.22;
    const targetRotX = -(1 - Math.min(1, p * 2.2)) * 0.045 - my * 0.025;
    const targetRotY = -Math.sin(p * Math.PI) * 0.038 - mx * 0.032;

    camera.position.set(targetX, targetY, targetZ);
    camera.rotation.set(targetRotX, targetRotY, 0);

    // Subtle floating Meridian coordinate lattice fades cleanly as Act 2 opens
    if (meridianGroupRef.current) {
      const fadeOut = Math.max(0, 1 - p * 2.7);
      meridianGroupRef.current.visible = fadeOut > 0.01;
      meridianGroupRef.current.position.z = 0.2 + p * 1.4;
      meridianGroupRef.current.rotation.z = mx * 0.015;
      meridianGroupRef.current.children.forEach((child, idx) => {
        const line = child as THREE.LineSegments;
        const m = line.material as THREE.LineBasicMaterial;
        m.opacity = idx === 0 ? fadeOut * 0.38 : fadeOut * 0.075;
      });
    }
  });

  return (
    <>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[planeW, planeH, 40, 24]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          depthWrite={false}
        />
      </mesh>

      {/* Luminous 3D Prime Meridian 00°00′E Spatial Reticle */}
      <group ref={meridianGroupRef}>
        <lineSegments geometry={meridianGeo}>
          <lineBasicMaterial color="#C7A66A" transparent opacity={0.38} />
        </lineSegments>
        <lineSegments geometry={gridGeo}>
          <lineBasicMaterial color="#176080" transparent opacity={0.075} />
        </lineSegments>
      </group>
    </>
  );
}

export function Hero3DCanvas({
  imageUrls,
  scrollProgressRef,
  mouseRef,
  active,
  onReady,
}: Hero3DCanvasProps) {
  return (
    <CanvasErrorBoundary fallback={null}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 0.28, 5.45], fov: 44, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        className="h-full w-full"
      >
        <color attach="background" args={['#080B10']} />
        <HeroCinemaScene
          imageUrls={imageUrls}
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
          onReady={onReady}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
