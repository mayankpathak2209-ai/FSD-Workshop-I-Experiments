import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function sendHtmlFile(fileName, res) {
  const filePath = path.join(__dirname, "public", fileName);
  try {
    const content = await readFile(filePath, "utf8");
    res.status(200).type("html").send(content);
  } catch (error) {
    console.error("Error reading HTML file:", error.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => {
  sendHtmlFile("index.html", res);
});

app.get("/about", (req, res) => {
  sendHtmlFile("about.html", res);
});

app.get("/contact", (req, res) => {
  sendHtmlFile("contact.html", res);
});

app.use((req, res) => {
  res.status(404).type("text/plain").send("Page not found");
});

app.listen(PORT, (err) => {
  if (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
  console.log(`Open http://localhost:${PORT}`);
});
