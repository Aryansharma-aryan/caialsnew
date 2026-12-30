import SEO, { breadcrumbSchema } from "../SEO/SEO";
import {
  AnimatedImmigrationBackdrop,
  ServiceMarquee,
  ServiceSearchDirectory,
} from "../Premium/DynamicBlocks";

export default function Services() {
  return (
    <main className="premium-shell text-slate-900">
      <SEO
        title="Immigration & Visa Services in Fremont & Tracy, CA | CAIALS"
        description="Explore CAIALS immigration and visa support in Fremont and Tracy, CA, including family petitions, green cards, citizenship, student visas, OCI, Indian passports, and Canada PR."
        keywords="immigration services Fremont CA, visa consultant near Fremont, Indian immigration services Fremont, USA immigration services for Indians"
        schema={[breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]}
      />

      <section className="relative overflow-hidden">
        <AnimatedImmigrationBackdrop />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="section-kicker">Services</p>
        <h1 className="premium-title mt-4 max-w-5xl text-4xl sm:text-6xl lg:text-7xl">
          Detailed immigration and visa services, built to be searchable and clear
        </h1>
        <p className="premium-text mt-6 max-w-3xl text-lg">
          Each service page is written to explain what the service covers, how the preparation
          process works, what documents are commonly reviewed, and what clients can expect while
          tracking next steps.
        </p>
        </div>
      </section>

      <ServiceMarquee />
      <ServiceSearchDirectory />
    </main>
  );
}
