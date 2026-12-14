import { useMemo } from 'react';
import { COMMUNITIES_26 } from '../data/communities26';
import { ASSOCIATED_SETTLEMENTS } from '../data/associatedSettlements';
import type { ArchivePhoto } from '../data/mediaArchive';
import { useRouter } from '../lib/router';
import { Interactive3DTemaMap } from '../components/map/Interactive3DTemaMap';

interface Explore3DPageProps {
  focusId?: string;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}

export function Explore3DPage({ focusId, onInspectPhoto }: Explore3DPageProps) {
  const { navigate } = useRouter();

  const externalFocus = useMemo(() => {
    if (!focusId) return null;
    const comm = COMMUNITIES_26.find((c) => c.id === focusId);
    if (comm) return { lng: comm.lng, lat: comm.lat, id: comm.id };
    const sett = ASSOCIATED_SETTLEMENTS.find((s) => s.id === focusId);
    if (sett) return { lng: sett.lng, lat: sett.lat, id: sett.id };
    return null;
  }, [focusId]);

  return (
    <div className="min-h-screen w-full bg-[#080B10] pt-16 text-[#F4F1E9]">
      <Interactive3DTemaMap
        standalone
        externalFocus={externalFocus}
        onInspectPhoto={onInspectPhoto}
        onOpenCommunityPage={(id) => navigate(`/communities/${id}`)}
      />
    </div>
  );
}
