import Link from "next/link";
import { getContentIndex } from "@/lib/content";
import { serviceTopics } from "@/lib/site";
import { metadataFor, BreadcrumbJsonLd } from "@/lib/seo";
import { PageIntro, OfferingCard, Eyebrow } from "@/components/ui";
import { Icon, SunMark } from "@/components/icons";

export const metadata = metadataFor(
  "Astrology services, baby names & Ram Shalakha",
  "Explore baby names, Ram Shalakha, face reading, birth charts, personal readings and astrology reports with Acharya Raman Kamra.",
  "/services/",
);
const existing = [
  ["Career & work", "/consultations/career-guidance/", "briefcase"],
  ["Marriage & matching", "/consultations/horoscope-matching/", "heart"],
  ["Child & baby reading", "/consultations/child-astrology/", "sun"],
  [
    "Birth-time rectification",
    "/consultations/birth-time-rectification/",
    "clock",
  ],
  ["Prashna / Horary", "/consultations/horary-prashna/", "compass"],
  ["Muhurata", "/consultations/muhurata/", "stars"],
  ["Gemstone guidance", "/consultations/gemstone-guidance/", "gem"],
  ["Foreign travel", "/consultations/foreign-travel-settlement/", "globe"],
];
export default async function ServicesPage() {
  const entries = (await getContentIndex()).filter(
    (entry) => entry.type === "service",
  );
  const featured = ["baby-names", "ram-shalakha"]
    .map((slug) => entries.find((entry) => entry.slug === slug))
    .filter((entry) => !!entry);
  return (
    <div className="services-page">
      <BreadcrumbJsonLd items={[{ title: "Services", path: "/services/" }]} />
      <PageIntro
        eyebrow="THE PRACTICE, IN MORE WAYS"
        title={
          <>
            A little guidance.
            <br />
            <em>A meaningful beginning.</em>
          </>
        }
        description="From choosing a name to understanding your chart, explore the traditions and personal services offered by Acharya Raman."
        breadcrumbs={[{ title: "Services" }]}
      />
      <section className="services-featured-section">
        <div className="container services-featured-grid">
          {featured.map((entry, index) => (
            <Link
              key={entry.id}
              href={entry.path}
              className={`service-feature service-feature-${index}`}
            >
              <SunMark className="service-feature-mark" />
              <Eyebrow light={index === 1}>
                {index === 0
                  ? "A NAME, WITH MEANING"
                  : "A MOMENT OF REFLECTION"}
              </Eyebrow>
              <h2>{entry.title}</h2>
              <p>{entry.excerpt}</p>
              <span className="service-feature-action">
                {index === 0 ? "Explore baby names" : "Open Ram Shalakha"}
                <Icon name="arrow-up" size={20} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      {serviceTopics.map((topic) => {
        const items = entries.filter(
          (entry) =>
            entry.category === topic.slug &&
            !featured.some((item) => item.id === entry.id),
        );
        if (!items.length) return null;
        return (
          <section className="section services-category" key={topic.slug}>
            <div className="container">
              <div className="section-heading">
                <div>
                  <Eyebrow>EXPLORE THE SERVICES</Eyebrow>
                  <h2>{topic.title}</h2>
                  <p>{topic.description}</p>
                </div>
              </div>
              <div className="offering-grid">
                {items.map((entry, index) => (
                  <OfferingCard
                    item={entry}
                    number={index + 1}
                    key={entry.id}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <section className="section services-consultations">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>LOOKING FOR SOMETHING SPECIFIC?</Eyebrow>
              <h2>
                Explore personal <em>consultations.</em>
              </h2>
              <p>
                Find guidance for a particular question, or browse the full
                consultation catalogue.
              </p>
            </div>
            <Link className="text-link" href="/consultations/">
              All consultations
              <Icon name="arrow-up" size={17} />
            </Link>
          </div>
          <div className="service-consultation-links">
            {existing.map(([title, href, icon]) => (
              <Link href={href} key={href}>
                <Icon name={icon} size={20} />
                <span>{title}</span>
                <Icon name="arrow-up" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
