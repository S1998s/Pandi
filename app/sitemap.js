import { articles } from "./blog/articles";
import { siteUrl } from "./lib/site";

const servicePages = [
  "control-board-repair",
  "door-seal-lock-repair",
  "drum-bearing-repair",
  "heating-element-repair",
  "motor-drive-belt-repair",
  "water-pump-drainage-repair",
];

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...servicePages.map((slug) => ({
      url: `${siteUrl}/services/${slug}.html`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/blog/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...articles.map((article) => ({
      url: `${siteUrl}/blog/${article.slug}/`,
      lastModified: new Date(`${article.publishedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
