import puppeteer from "puppeteer";
import ejs from "ejs";
import path from "path";
import { fileURLToPath } from "url";
import { ItineraryData } from "../types/itinerary.js";

export async function renderItineraryPDF(itineraryData: ItineraryData) {
  // Get the directory name for ES module compatibility
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const templatePath = path.resolve(__dirname, "../templates/itineraryTemplate.ejs");
  const html = await ejs.renderFile(templatePath, { itinerary: itineraryData });

  const browser = await puppeteer.launch({
    headless: true, // Use boolean value for compatibility
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"]
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });

  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" }
  });

  await browser.close();
  return pdf;
}
