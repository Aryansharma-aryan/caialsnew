import { Link } from "react-router-dom";
import SEO from "../SEO/SEO";

export default function NotFound() {
  return (
    <main className="premium-shell flex flex-1 items-center text-slate-900">
      <SEO title="Page not found | CAIALS" description="The page you requested could not be found. Explore CAIALS immigration and visa support services or contact the team." robots="noindex, follow" />
      <section className="mx-auto w-full max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="section-kicker">404 · Page not found</p>
        <h1 className="premium-title mt-4 text-4xl sm:text-6xl">We couldn’t find that page.</h1>
        <p className="premium-text mx-auto mt-5 max-w-xl">The address may have changed or the page may no longer be available. Browse our services or return to the home page.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/services" className="premium-button px-7 py-3 text-center text-sm font-bold">Explore services</Link>
          <Link to="/" className="soft-button px-7 py-3 text-center text-sm font-bold">Go to home</Link>
        </div>
      </section>
    </main>
  );
}
