import Image from "next/image";
import Link from "next/link";
import JsonLd from "../components/json-ld";
import { getWhatsAppUrl, siteName, siteUrl } from "../lib/site";
import { articles } from "./articles";
import styles from "./blog.module.css";

export const metadata = {
  title: "Washing Machine Repair Guides and Tips",
  description:
    "Practical washing machine troubleshooting, maintenance and repair guides from Wash Fix Service Chennai.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title: "Washing Machine Repair Guides and Tips",
    description:
      "Practical washing machine troubleshooting, maintenance and repair guides from Wash Fix Service Chennai.",
    url: "/blog/",
    images: ["/images/blog/washer-not-spinning.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Washing Machine Repair Guides and Tips",
    description:
      "Practical washing machine troubleshooting, maintenance and repair guides from Wash Fix Service Chennai.",
    images: ["/images/blog/washer-not-spinning.svg"],
  },
};

const categories = [
  {
    id: "spin-and-drum",
    name: "Spin and drum",
    articles: articles.filter((article) => article.category === "Spin and drum"),
  },
  {
    id: "water-and-drainage",
    name: "Water and drainage",
    articles: articles.filter(
      (article) => article.category === "Water and drainage"
    ),
  },
];

export default function BlogIndexPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Wash Fix Service Chennai, I would like to enquire about washing machine repair."
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Washing Machine Repair Guides and Tips",
    description: metadata.description,
    url: `${siteUrl}/blog/`,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/blog/${article.slug}/`,
        name: article.title,
      })),
    },
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog/`,
      },
    ],
  };

  return (
    <main className={`container ${styles.page}`}>
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />

      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Blog</span>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Wash Fix Service Chennai</p>
          <h1>Washing Machine Repair Guides</h1>
          <p>
            Understand common washer problems, what you can safely check, and
            when a repair technician should inspect the machine.
          </p>
          <div className={styles.actions}>
            <Link className="btn btn-primary" href="/#booking-card">
              Book a Repair
            </Link>
            <a className="btn btn-outline" href="tel:+919445959685">
              Call +91 94459 59685
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image
            src="/images/blog/washer-not-spinning.svg"
            alt="Washing machine illustration for repair and troubleshooting guides"
            width={1200}
            height={630}
            priority
          />
        </div>
      </section>

      <nav className={styles.categoryNav} aria-label="Blog categories">
        <span>Browse topics:</span>
        {categories.map((category) => (
          <a href={`#${category.id}`} key={category.id}>
            {category.name}
          </a>
        ))}
      </nav>

      {categories.map((category) => (
        <section
          className={styles.categorySection}
          id={category.id}
          key={category.id}
        >
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Repair advice</p>
            <h2>{category.name}</h2>
          </div>
          <div className={styles.cardGrid}>
            {category.articles.map((article) => (
              <article className={styles.card} key={article.slug}>
                <Link
                  className={styles.cardImage}
                  href={`/blog/${article.slug}/`}
                  aria-label={`Read ${article.title}`}
                >
                  <Image
                    src={article.featuredImage}
                    alt={article.imageAlt}
                    width={1200}
                    height={630}
                  />
                </Link>
                <div className={styles.cardBody}>
                  <p className={styles.cardCategory}>{article.category}</p>
                  <h3>
                    <Link href={`/blog/${article.slug}/`}>
                      {article.title}
                    </Link>
                  </h3>
                  <time dateTime={article.publishedAt}>
                    {new Date(`${article.publishedAt}T12:00:00`).toLocaleDateString(
                      "en-IN",
                      { day: "numeric", month: "short", year: "numeric" }
                    )}
                  </time>
                  <p className={styles.excerpt}>{article.excerpt}</p>
                  <Link
                    className={styles.readMore}
                    href={`/blog/${article.slug}/`}
                  >
                    Read article <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className={styles.cta}>
        <div>
          <p className={styles.eyebrow}>Need help with a washer fault?</p>
          <h2>Arrange a repair enquiry</h2>
          <p>
            Share the machine brand and symptoms so the service team can follow
            up about your repair request.
          </p>
        </div>
        <div className={styles.actions}>
          <a
            className="btn btn-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
          <Link className="btn btn-outline" href="/#services">
            View repair services
          </Link>
        </div>
      </section>
    </main>
  );
}
