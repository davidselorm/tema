import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';

export default function NotFoundPage() {
  return (
    <MeridianShell title="Not Found" surface="dark">
      <section className="mx-auto flex min-h-[75svh] max-w-3xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8">
        <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
          404 · Off the Meridian
        </p>
        <h1 className="font-serif-ed mt-4 text-6xl leading-[0.95] text-[#F4EFE6] sm:text-8xl">
          Coordinates <span className="italic text-[#D4A359]">not found</span>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F4EFE6]/65 sm:text-base">
          That route does not exist in the Tema Meridian 0° atlas. Return to the index or open the
          interactive map to continue exploring.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#F4EFE6] px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#0D0C0A] transition-colors hover:bg-[#D4A359]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Index
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/20 px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
          >
            <Compass className="h-3.5 w-3.5" /> Open Atlas
          </Link>
        </div>
      </section>
    </MeridianShell>
  );
}
