const fs = require("fs");

const filePath = "./src/App.jsx";

let content = fs.readFileSync(filePath, "utf-8");

// Step 1: Target ONLY the flashcard motion.div (the one with rotateY)
const updated = content.replace(
  /(<motion\.div[\s\S]*?rotateY:[\s\S]*?animate={{)([\s\S]*?)}([\s\S]*?>)/,
  (match, start, animateContent, end) => {
    // Remove ONLY the floating y animation
    const cleaned = animateContent.replace(
      /y:\s*\[[^\]]+\],?/g,
      ""
    );

    return `${start}${cleaned}}${end}`;
  }
);

// Step 2: Save file
fs.writeFileSync(filePath, updated, "utf-8");

console.log("✅ Flashcard animation cleaned (floating removed, glow kept)");