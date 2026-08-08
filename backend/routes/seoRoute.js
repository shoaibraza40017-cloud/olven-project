import express from "express";
import Product from "../models/productModel.js";

const router = express.Router();

const BASE_URL = "https://www.dudedice.com";

/*
|--------------------------------------------------------------------------
| Sitemap
|--------------------------------------------------------------------------
*/

router.get("/sitemap.xml", async (req, res) => {
  try {
    const products = await Product.find(
      {},
      "_id updatedAt"
    ).lean();

    const staticPages = [
      {
        url: `${BASE_URL}/`,
        priority: "1.0",
        changefreq: "weekly",
      },
      {
        url: `${BASE_URL}/collection`,
        priority: "0.9",
        changefreq: "weekly",
      },
      {
        url: `${BASE_URL}/about`,
        priority: "0.7",
        changefreq: "monthly",
      },
      {
        url: `${BASE_URL}/contact`,
        priority: "0.7",
        changefreq: "monthly",
      },
    ];

    const productPages = products.map((product) => ({
      url: `${BASE_URL}/product/${product._id}`,
      priority: "0.8",
      changefreq: "weekly",
      lastmod: product.updatedAt
        ? new Date(product.updatedAt).toISOString()
        : null,
    }));

    const allPages = [
      ...staticPages,
      ...productPages,
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${allPages
  .map(
    (page) => `
  <url>
    <loc>${page.url}</loc>
    ${
      page.lastmod
        ? `<lastmod>${page.lastmod}</lastmod>`
        : ""
    }
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join("")}

</urlset>`;

    res
      .status(200)
      .set("Content-Type", "application/xml")
      .send(xml);
  } catch (error) {
    console.error("Sitemap generation error:", error);

    res
      .status(500)
      .set("Content-Type", "text/plain")
      .send("Unable to generate sitemap");
  }
});

/*
|--------------------------------------------------------------------------
| Robots.txt
|--------------------------------------------------------------------------
*/

router.get("/robots.txt", (req, res) => {
  const robots = `User-agent: *
Allow: /

Sitemap: https://www.dudedice.com/sitemap.xml
`;

  res
    .status(200)
    .set("Content-Type", "text/plain")
    .send(robots);
});

export default router;