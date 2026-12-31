import { Link, useParams } from "react-router-dom";
import SEO, { breadcrumbSchema, faqSchema } from "../SEO/SEO";
import {
  businessName,
  email,
  officeLocations,
  phone,
  phoneHref,
  serviceLinks,
  servicePages,
  siteUrl,
} from "../../data/seoContent";
import {
  AnimatedImmigrationBackdrop,
  DocumentPrepPanel,
  ProcessTracker,
  SearchableFaq,
  ServiceMarquee,
} from "../Premium/DynamicBlocks";
import NotFound from "./NotFound";

const commonDocuments = [
  "Passport and identity documents",
  "Current immigration or visa records",
  "Civil documents such as birth, marriage, or divorce records when applicable",
  "Financial, employment, admission, travel, or family evidence based on the service",
  "Translations, photos, and government-specific supporting materials when required",
];

const serviceDocumentGuides = {
  "family-immigration": ["Petitioner's passport or U.S. identity/status proof", "Beneficiary's passport, birth certificate, and civil status records", "Marriage certificate and proof of a genuine relationship for spouse cases", "Birth/adoption records linking parent and child where relevant", "Prior marriage termination records if applicable", "Sponsor tax transcripts, income evidence, and household details when financial sponsorship applies", "Certified translations for documents not in English"],
  "green-card-petitions": ["Petitioner and applicant passports and identity records", "Birth, marriage, divorce, or adoption certificates relevant to the petition", "Proof of the qualifying family relationship", "Current immigration status and entry records for applicants in the United States", "Sponsor tax transcripts and income evidence when required", "Passport-style photos and prior immigration notices if requested"],
  "citizenship-applications": ["Permanent resident card, front and back", "Travel and address history for the applicable eligibility period", "Marriage and spouse status documents if applying through a spouse category", "Tax, child support, or court records if relevant to the applicant's history", "Selective Service information where applicable", "Legal name change documents and certified translations if applicable"],
  "business-visitor-visas": ["Valid passport and prior passports with travel history", "DS-160 confirmation and appointment details when applicable", "Trip purpose, itinerary, and invitation or event details", "Employment, business, or study evidence showing current circumstances", "Funding evidence and who will pay for the trip", "Evidence of plans and responsibilities outside the destination country", "Host details for a family visit, if applicable"],
  "student-visas": ["Passport and visa application confirmation", "Admission letter and I-20 or equivalent school-issued document", "Fee payment and SEVIS records when applicable", "Academic transcripts, certificates, and test scores", "Bank statements, sponsor income records, and funding plan", "Scholarship or assistantship letter if applicable", "Study plan and prior immigration/travel records"],
  "oci-card-services": ["Current foreign passport and proof of lawful status in the country of application", "Applicant's birth certificate and current address evidence", "Applicant and parents' or grandparents' Indian-origin evidence, as relevant", "Renunciation or surrender certificate if applicable", "Marriage certificate or name-change evidence when records differ", "Existing OCI card for reissue or update requests", "Photos and signature/thumb impression in the current mission's required format"],
  "indian-passport-assistance": ["Current or expired Indian passport, including relevant pages", "Proof of U.S. residence and lawful status", "Address evidence and any required Indian address details", "Birth certificate and parents' documents for a minor applicant", "Marriage certificate or name-change evidence if applicable", "Police report and lost-passport details if applicable", "Photos, signatures, and self-attested copies in the current consular format"],
  "india-visa-services": ["Passport meeting the destination authority's validity requirements", "Completed application and appointment or e-Visa details", "Recent photograph meeting the current specification", "Travel itinerary and accommodation details", "Purpose-specific invitation, business, medical, or host documents", "Proof of U.S. residence/status for applicants applying from the USA", "Previous India visa or OCI details if applicable"],
  "religious-visas": ["Applicant passport, immigration history, and qualifications", "Sponsoring organization's registration and tax-exempt status records", "Detailed role, duties, worksite, and compensation or support plan", "Evidence of the applicant's qualifying religious work history", "Organization financial and staffing information requested for the case", "Relevant petition notices and prior status documents"],
  "uk-canada-visa-pr": ["Passports and travel history for each applicant", "Purpose-specific forms and appointment confirmations", "Employment, education, or business records", "Bank statements and source-of-funds evidence", "Invitation, host status, or relationship evidence for visits", "Admission and tuition records for study cases", "Language test, education assessment, work history, and family civil records when relevant to PR"],
};

export default function ServicePage() {
  const { slug } = useParams();
  const service = servicePages.find((item) => item.slug === slug);

  if (!service) return <NotFound />;

  const related = serviceLinks.filter((link) => link.path !== `/${service.slug}`);
  const requiredDocuments = service.documents || serviceDocumentGuides[service.slug] || commonDocuments;

  return (
    <main className="premium-shell text-slate-900">
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        keywords={service.keywords}
        schema={[
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortTitle, path: `/${service.slug}` },
          ]),
        ]}
      />

      <section className="relative overflow-hidden">
        <AnimatedImmigrationBackdrop />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <Link to="/" className="hover:text-red-700">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/services" className="hover:text-red-700">Services</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{service.shortTitle}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="section-kicker">CAIALS service guide</p>
            <h1 className="premium-title mt-4 max-w-5xl text-4xl sm:text-5xl lg:text-6xl">{service.title}</h1>
            <p className="premium-text mt-6 max-w-3xl text-lg">{service.intro}</p>
            <p className="premium-text mt-4 max-w-3xl">
              This service is designed for clients who want clear guidance, organized paperwork,
              and a realistic understanding of the preparation process. CAIALS focuses on accurate
              documentation and professional support while government agencies make the final
              decisions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/consultation" className="premium-button inline-flex min-h-12 items-center justify-center px-7 py-3 text-center text-sm font-bold">
                Start this service
              </Link>
              <a href={phoneHref} className="soft-button inline-flex min-h-12 items-center justify-center px-7 py-3 text-center text-sm font-bold">
                Call {phone}
              </a>
            </div>
          </div>

          <aside className="premium-card rounded-[1.5rem] p-6">
            <h2 className="text-xl font-bold text-slate-950">CAIALS Office</h2>
            <p className="premium-text mt-4 text-sm">
              <strong>{businessName}</strong><br />
              {officeLocations.map((office) => <span key={office.name}><strong>{office.name}:</strong> {office.address}<br /></span>)}
              Website: <a className="text-red-700" href={siteUrl}>{siteUrl}</a><br />
              Email: <a className="text-red-700" href={`mailto:${email}`}>{email}</a>
            </p>
            <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-sm font-semibold text-white/60">Serving</p>
              <p className="mt-2 text-sm leading-6">Fremont, nearby Bay Area, USA, and Indian clients.</p>
            </div>
          </aside>
        </div>
        </div>
      </section>

      <ServiceMarquee />

      <section className="premium-band">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="section-kicker">What this service includes</p>
            <h2 className="premium-title mt-3 text-4xl">Detailed support areas</h2>
            <p className="premium-text mt-5">
              CAIALS explains the service in plain language and helps clients understand the
              documents, forms, timing, and preparation steps that may apply to their situation.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.services.map((item, index) => (
              <article key={item} className="premium-card reveal-up rounded-2xl p-5" style={{ animationDelay: `${index * 80}ms` }}>
                <p className="text-sm font-bold text-red-700">Support {index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-slate-950">{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div>
          <p className="section-kicker">Process and tracking</p>
          <h2 className="premium-title mt-3 text-4xl">How CAIALS helps you move through the process</h2>
          <p className="premium-text mt-5">
            The exact government timeline depends on the visa or immigration category, agency
            workload, and case facts. CAIALS keeps the preparation process organized so clients know
            what has been gathered, what still needs review, and what comes next.
          </p>
        </div>
          <ProcessTracker />
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <p className="section-kicker">Documents</p>
            <h2 className="premium-title mt-3 text-4xl">Common documents clients should prepare</h2>
            <p className="premium-text mt-5">
              Start with this service-specific list. The receiving agency may ask for more, and some
              items may not apply to your case. We confirm the current checklist with you before filing.
            </p>
            <p className="premium-text mt-5 text-sm">Please do not send original identity documents by post until the relevant authority's instructions have been checked. Copies and translations may need specific formats.</p>
          </div>
          <ul className="space-y-3">
            {requiredDocuments.map((item) => (
              <li key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-700">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="premium-band">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="section-kicker">A clear, practical process</p>
          <h2 className="premium-title mt-3 max-w-3xl text-4xl">Know what happens at each step</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["1", "Tell us your situation", "Share the service you need, your location, and any deadline or notice you have received."],
              ["2", "Confirm the checklist", "We discuss the purpose and receiving authority, then identify the documents and forms relevant to your case."],
              ["3", "Prepare and review", "You provide copies; we help organize the package and flag missing or inconsistent information for your attention."],
              ["4", "Submit and follow up", "You receive the agreed next steps for appointment or submission. Government decisions and processing times remain with the authority."],
            ].map(([number, title, copy]) => <li key={number} className="premium-card rounded-2xl p-5"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-700 text-sm font-extrabold text-white">{number}</span><h3 className="mt-4 font-extrabold text-slate-950">{title}</h3><p className="premium-text mt-2 text-sm">{copy}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="premium-band">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <DocumentPrepPanel serviceName={service.shortTitle} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <SearchableFaq faqs={service.faqs} title={`Questions about ${service.shortTitle}`} />
          </div>
          <aside className="premium-card h-fit rounded-[1.5rem] p-6">
            <h2 className="text-xl font-bold text-slate-950">Related service pages</h2>
            <ul className="mt-5 space-y-3">
              {related.slice(0, 9).map((link) => (
                <li key={link.path}>
                  <Link className="text-sm font-bold text-red-700 hover:text-red-900" to={link.path}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
