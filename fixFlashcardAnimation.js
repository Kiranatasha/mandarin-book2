import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appPath = path.join(__dirname, "src", "App.jsx");

let content = fs.readFileSync(appPath, "utf8");

const before = content;

const replace = (pattern, value) => {
  content = content.replace(pattern, value);
};

replace(
  /  const buttonStyle = \{[\s\S]*?  \};/,
  `  const buttonStyle = {
    padding: "10px 22px",
    borderRadius: "999px",
    border: "1px solid #d7dee7",
    cursor: "pointer",
    fontWeight: 800,
    background: "#ffffff",
    color: "#1f2937",
    boxShadow: "0 1px 2px rgba(15, 23, 42, 0.08)",
  };`
);

replace(/background: "radial-gradient\(circle at top, #0f172a, #020617\)",/g, 'background: "#f7f8fa",');
replace(/color: "white",/g, 'color: "#1f2937",');
replace(/fontFamily: "'Nunito', 'Poppins', 'Arial Rounded MT Bold', sans-serif",/g, `fontFamily: "'Nunito', sans-serif",`);

replace(/📚✨ Mandarin Flashcard Books ✨/g, "Mandarin Flashcard Books");
replace(/style=\{\{ marginBottom: "30px", color: "#22d3ee", fontWeight: 800 \}\}/g, 'style={{ marginBottom: "30px", color: "#111827", fontWeight: 800 }}');

replace(/<motion\.button/g, "<motion.button");

replace(/animate=\{\{\s*y:\s*\[0,\s*-6,\s*0\]\s*\}\}\s*/g, "");
replace(/transition=\{\{\s*duration:\s*2,\s*repeat:\s*Infinity,\s*ease:\s*"easeInOut"\s*\}\}\s*/g, "");
replace(/animate=\{\{\s*y:\s*\[0,\s*-30,\s*0\]\s*\}\}\s*/g, "");
replace(/transition=\{\{\s*duration:\s*4 \+ i,\s*repeat:\s*Infinity,\s*ease:\s*"easeInOut",?\s*\}\}\s*/g, "");
replace(/whileHover=\{\{\s*scale:\s*1\.15,\s*y:\s*-2\s*\}\}/g, 'whileHover={{ scale: 1.1 }}');

replace(
  /animate=\{\{\s*rotateY:\s*flipped \? 180 : 0,\s*y:\s*\[0,\s*-6,\s*0\],\s*boxShadow:\s*\[[\s\S]*?\]\s*\}\}/,
  'animate={{ rotateY: flipped ? 180 : 0 }}'
);

replace(/whileHover=\{\{\s*scale:\s*1\.05\s*\}\}/g, "");

replace(
  /\s*\{\/\* 🌌 Animated gradient background \*\/\}[\s\S]*?\{\/\* ✨ Floating blobs \*\/\}[\s\S]*?<\/div>\n\n/,
  "\n"
);

replace(
  /background:\s*"linear-gradient\(135deg,\s*rgba\(34,211,238,0\.2\),\s*rgba\(168,85,247,0\.2\)\)",\s*boxShadow:\s*"0 0 25px rgba\(34,211,238,0\.4\)",/g,
  'background: "#ffffff",\n                    border: "1px solid #e5e7eb",\n                    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",'
);

replace(
  /background:\s*"linear-gradient\(135deg,\s*rgba\(168,85,247,0\.2\),\s*rgba\(34,211,238,0\.2\)\)",/g,
  'background: "#ffffff",\n                    border: "1px solid #e5e7eb",'
);

replace(/<h2 style=\{\{ fontSize: "2\.5rem", color: "#ffffff" \}\}>/g, '<h2 style={{ fontSize: "2.5rem", color: "#111827" }}>');
replace(/<p>\{card\.pinyin\}<\/p>/g, '<p style={{ color: "#4b5563", marginBottom: "10px" }}>{card.pinyin}</p>');
replace(/<p style=\{\{ color: "#22d3ee", fontWeight: "bold" \}\}>/g, '<p style={{ color: "#111827", fontWeight: "bold" }}>');

if (content === before) {
  throw new Error("No changes were applied to src/App.jsx");
}

fs.writeFileSync(appPath, content);
console.log("Updated src/App.jsx with minimal flashcard animations");
