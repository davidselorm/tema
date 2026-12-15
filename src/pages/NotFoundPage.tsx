import { Link } from 'react-router-dom';
import { PageFrame } from '@/components/layout/PageFrame';
import { EditorialLabel } from '@/components/ui';

export default function NotFoundPage() {
  return (
    <PageFrame title="Page not found">
      <section className="mx-auto max-w-3xl px-5 py-24 sm:px-10">
        <EditorialLabel prefix="line">404</EditorialLabel>
        <h1 className="type-chapter mt-5">Lost at sea</h1>
        <p className="type-body mt-4 text-[#7892A8]">That page does not exist in this documentary.</p>
        <Link to="/" className="mt-6 inline-block text-[#19D8F2] hover:underline">
          Return to the opening →
        </Link>
      </section>
    </PageFrame>
  );
}
