import path from "path";
import { fileURLToPath } from "url";
import express from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set("trust proxy", 1);
const PORT = Number(process.env.PORT) || 3000;

// ป้องกันการเข้าถึงไฟล์ระบบผ่าน static middleware
app.use((req, res, next) => {
  const p = req.path.toLowerCase();
  if (
    p.startsWith("/.") ||
    p.startsWith("/node_modules") ||
    p === "/node.js" ||
    p === "/package.json" ||
    p === "/package-lock.json"
  ) {
    return res.status(404).end();
  }
  next();
});

app.use(express.static(__dirname));

// ทุกเส้นทางอื่น ๆ ให้แสดงหน้าปิดปรับปรุง (index.html)
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Hyper Production maintenance server running at http://localhost:${PORT}`);
});
