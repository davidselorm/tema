import { COMMUNITIES_26, type CommunityRecord } from '../data/communities26';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../data/mediaArchive';
import { useRouter } from '../lib/router';
import { CommunitiesExplorerSection } from '../components/communities/CommunitiesExplorerSection';

interface CommunitiesDirectoryPageProps {
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}

export function CommunitiesDirectoryPage({ onInspectPhoto }: CommunitiesDirectoryPageProps) {
  const { navigate } = useRouter();

  const tmaCount = COMMUNITIES_26.filter(
    (c) => c.municipality === 'Tema Metropolitan Assembly',
  ).length;
  const twmaCount = COMMUNITIES_26.filter(
    (c) => c.municipality === 'Tema West Municipal Assembly',
  ).length;
  const kkmaCount = COMMUNITIES_26.filter(
    (c) => c.municipality === 'Kpone-Katamanso Municipal Assembly',
  ).length;

  const handleFly3D = (comm: CommunityRecord) => {
    navigate(`/explore?focus=${comm.id}`);
  };

  return (
    <div className="min-h-screen w-full bg-[#080B10] text-[#F4F1E9]">
      {/* Full-Bleed Architectural Masthead */}
      <header className="relative flex min-h-[58vh] items-end overflow-hidden bg-[#080B10] pb-14 pt-32 sm:pb-20">
        <img
          src={MEDIA_ARCHIVE.aerialSakumonoCity.src}
          alt={MEDIA_ARCHIVE.aerialSakumonoCity.alt}
          className="cinema-plate absolute inset-0 h-full w-full object-cover opacity-38"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10]/78 via-[#102A3A]/55 to-[#080B10]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1480px] px-6 sm:px-12">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
            TDC GHANA LTD MASTER PLAN · 26 DEDICATED COMMUNITY PAGES
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.6rem,6.8vw,6rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[#F4F1E9]">
            The 26{' '}
            <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
              Communities
            </span>{' '}
            of Tema
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A5ADB5] sm:text-base">
            From Community 1 astride the Greenwich Prime Meridian to Community 26 along the eastern
            Kpone corridor — every single planned precinct has its own dedicated monograph page,
            unique photography, live 3D aerial view, and geographical neighbours.
          </p>

          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-[#F4F1E9]/14 pt-6 sm:grid-cols-4">
            <div>
              <p className="font-display text-2xl font-bold text-[#C7A66A]">26</p>
              <p className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#A5ADB5]">
                Total Precincts
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#F4F1E9]">{tmaCount}</p>
              <p className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#A5ADB5]">
                TMA Core
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#F4F1E9]">{twmaCount}</p>
              <p className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#A5ADB5]">
                Tema West (TWMA)
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#F4F1E9]">{kkmaCount}</p>
              <p className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#A5ADB5]">
                Kpone-Katamanso
              </p>
            </div>
          </div>
        </div>
      </header>

      <CommunitiesExplorerSection
        isStandalonePage
        onOpenCommunityPage={(id) => navigate(`/communities/${id}`)}
        onInspectPhoto={onInspectPhoto}
        onFlyMain3DMap={handleFly3D}
      />
    </div>
  );
}
