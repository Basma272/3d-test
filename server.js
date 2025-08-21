import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const PORT = 3000;
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// نخلي كل الملفات ثابتة
app.use(express.static(__dirname));

// نخلي الموديلات متاحة
app.use('/models', express.static(path.join(__dirname, 'models')));

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});