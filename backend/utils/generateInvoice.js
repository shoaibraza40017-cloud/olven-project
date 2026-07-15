import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import invoiceTemplate from "../templates/invoiceTemplate.js";

const generateInvoice = async ({
  order,
  invoiceNumber,
  invoiceDate
}) => {

  let browser;

  try {

    const invoiceDir = path.join(process.cwd(), "public", "invoices");

    if (!fs.existsSync(invoiceDir)) {
      fs.mkdirSync(invoiceDir, { recursive: true });
    }

    const fileName = `invoice-${order._id}.pdf`;
    const filePath = path.join(invoiceDir, fileName);

    browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox"
      ]
    });

    const page = await browser.newPage();

    const html = invoiceTemplate({
      order,
      invoiceNumber,
      invoiceDate
    });

    await page.setContent(html, {
      waitUntil: "networkidle0"
    });

    await page.emulateMediaType("screen");

    await page.pdf({
      path: filePath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: "20px",
        right: "20px",
        bottom: "20px",
        left: "20px"
      }
    });

    await browser.close();

    return {
      success: true,
      fileName,
      filePath,
      invoiceUrl: `${process.env.BACKEND_URL}/invoices/${fileName}`
    };

  } catch (error) {

    console.error("Invoice Generation Error:", error);

    if (browser) {
      await browser.close();
    }

    throw error;
  }

};

export default generateInvoice;