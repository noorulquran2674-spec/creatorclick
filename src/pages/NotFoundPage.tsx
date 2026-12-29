import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found – CreatorClick"
        description="The page you were looking for could not be found. Browse CreatorClick’s free YouTube thumbnail and title tools."
        path="/404"
        noIndex
      />

      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-sm font-semibold text-[#F5222D]">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#071B46] sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-[#071B46]/70">
          The link you followed may be broken or moved. Head back to the homepage or open any of our six free YouTube creator tools.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#071B46] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#102B66]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            to="/tools"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F5222D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D4131E]"
          >
            Explore All Tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
