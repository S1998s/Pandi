import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../components/json-ld";
import { getWhatsAppUrl, siteName, siteUrl } from "../../lib/site";
import { articles, getArticleBySlug } from "../articles";
import styles from "../blog.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: {
      canonical: `/blog/${article.slug}/`,
    },
    authors: [{ name: siteName }],
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName,
      title: article.seoTitle,
      description: article.metaDescription,
      url: `/blog/${article.slug}/`,
      publishedTime: `${article.publishedAt}T00:00:00.000Z`,
      images: [
        {
          url: article.featuredImage,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [article.featuredImage],
    },
  };
}

function ArticleSection({ section }) {
  return (
    <section className={styles.articleSection}>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.bullets && (
        <ul>
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {section.subheadings?.map((subheading) => (
        <div className={styles.subsection} key={subheading.heading}>
          <h3>{subheading.heading}</h3>
          {subheading.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ))}
    </section>
  );
}

function BreadcrumbJsonLd({ article }) {
  return (
    <JsonLd
      data={{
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
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${siteUrl}/blog/${article.slug}/`,
          },
        ],
      }}
    />
  );
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const whatsappUrl = getWhatsAppUrl(
    `Hi Wash Fix Service Chennai, I read "${article.title}" and would like to enquire about a repair.`
  );
  const relatedArticles = article.relatedSlugs
    .map((relatedSlug) => getArticleBySlug(relatedSlug))
    .filter(Boolean);

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${article.slug}/`,
    },
    headline: article.title,
    description: article.metaDescription,
    image: [`${siteUrl}${article.featuredImage}`],
    datePublished: `${article.publishedAt}T00:00:00.000Z`,
    author: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/WashFixLogoLatest.jpeg`,
      },
    },
    articleSection: article.category,
    inLanguage: "en-IN",
  };

  return (
    <main className={`container ${styles.page}`}>
      <JsonLd data={articleStructuredData} />
      <BreadcrumbJsonLd article={article} />

      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog/">Blog</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{article.title}</span>
      </nav>

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <p className={styles.cardCategory}>{article.category}</p>
          <h1>{article.title}</h1>
          <p className={styles.articleIntro}>{article.excerpt}</p>
          <time dateTime={article.publishedAt}>
            Published{" "}
            {new Date(`${article.publishedAt}T12:00:00`).toLocaleDateString(
              "en-IN",
              { day: "numeric", month: "long", year: "numeric" }
            )}
          </time>
        </header>

        <figure className={styles.featuredImage}>
          <Image
            src={article.featuredImage}
            alt={article.imageAlt}
            width={1200}
            height={630}
            priority
          />
        </figure>

        <div className={styles.articleBody}>
          {article.sections.map((section) => (
            <ArticleSection key={section.heading} section={section} />
          ))}
        </div>

        <section className={styles.serviceLinks} aria-labelledby="related-service">
          <h2 id="related-service">Related repair services</h2>
          <ul>
            {article.serviceLinks.map((service) => (
              <li key={service.href}>
                <Link href={service.href}>{service.label}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.faq} aria-labelledby="faq-heading">
          <h2 id="faq-heading">Frequently asked questions</h2>
          {article.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>

        <section className={styles.cta}>
          <div>
            <p className={styles.eyebrow}>Wash Fix Service Chennai</p>
            <h2>Need help with this washing machine problem?</h2>
            <p>
              Share what the machine is doing and the service team can follow
              up about your repair enquiry.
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
            <a className="btn btn-outline" href="tel:+919445959685">
              Call +91 94459 59685
            </a>
          </div>
        </section>

        <section className={styles.related} aria-labelledby="related-articles">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Keep reading</p>
            <h2 id="related-articles">Related guides</h2>
          </div>
          <div className={styles.relatedGrid}>
            {relatedArticles.map((relatedArticle) => (
              <Link
                className={styles.relatedCard}
                href={`/blog/${relatedArticle.slug}/`}
                key={relatedArticle.slug}
              >
                <span>{relatedArticle.category}</span>
                <strong>{relatedArticle.title}</strong>
                <span className={styles.readMore}>Read article →</span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
