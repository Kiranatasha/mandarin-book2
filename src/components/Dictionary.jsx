import { useState } from "react";

export default function Dictionary({ 
  books = [], 
  onSelectWord = () => {}, 
  onBack = () => {} 
}) {
  if (!books) return null;

  const [query, setQuery] = useState("");
  const [selectedWord, setSelectedWord] = useState(null);

  const allWords = books.flatMap((book, bookIndex) =>
  book.chapters.flatMap((chapter, chapterIndex) =>
    chapter.words.map((word, wordIndex) => ({
      ...word,
      bookTitle: book.title,
      chapterTitle: chapter.title,
      bookIndex,
      chapterIndex,
      wordIndex,
    }))
  )
);
  // 🔧 helpers: normalize pinyin (remove tones) + highlight
  const normalize = (str = "") =>
    str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // remove tone marks

  const highlight = (text = "", q = "") => {
    if (!q) return text;
    const normText = normalize(text);
    const normQ = normalize(q);
    const idx = normText.indexOf(normQ);
    if (idx === -1) return text;

    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: "#22d3ee", fontWeight: "bold" }}>
          {text.slice(idx, idx + q.length)}
        </span>
        {text.slice(idx + q.length)}
      </>
    );
  };

  // 🔍 SEARCH LOGIC (USING DICTIONARY DATA)
  const results =
  query.trim() === ""
    ? []
    : allWords.filter((word) => {
      const hanzi = word.hanzi || "";
      const pinyin = word.pinyin || "";
      const englishText = word.english || word.meaning || "";

      return (
        hanzi.includes(query) ||
        normalize(pinyin).includes(normalize(query)) ||
        normalize(englishText).includes(normalize(query))
      );
    });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "80px",
        minHeight: "100vh",
        color: "white",
      }}
    >
      {/* TITLE */}
      <h2
        className="animated-gradient-text"
        style={{
          marginBottom: "10px",
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        Mini Dictionary
      </h2>

      {/* BACK BUTTON */}
      <button
        onClick={onBack}
        style={{
          marginBottom: "20px",
          padding: "14px 26px",
          borderRadius: "999px",
          border: "none",
          cursor: "pointer",
          fontWeight: 700,
          fontSize: "14px",
          color: "white",
          backgroundImage: `
            linear-gradient(#0b0f1a, #0b0f1a),
            linear-gradient(90deg, #ff8a00, #a855f7, #7dd3fc)
          `,
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
          border: "1px solid transparent",
          boxShadow: "0 0 20px rgba(168,85,247,0.5)",

          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.05)";
          e.target.style.boxShadow = "0 0 30px rgba(168,85,247,0.8)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.boxShadow = "0 0 20px rgba(168,85,247,0.5)";
        }}
      >
        ← Home
      </button>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search hanzi / pinyin / english..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "14px",
          width: "320px",
          borderRadius: "999px",
          border: "none",
          outline: "none",
          background: "rgba(255,255,255,0.1)",
          color: "white",
          fontSize: "14px",
        }}
      />

      {/* RESULTS */}
      <div style={{ marginTop: "30px", width: "100%", maxWidth: "500px" }}>
       {query.trim() !== "" && (
  <div style={{ marginTop: "20px", width: "320px" }}>
    {results.length === 0 ? (
      <p style={{ opacity: 0.6 }}>No results found</p>
    ) : (
      results.map((word, i) => (
        <div
          key={i}
          onClick={() => setSelectedWord(word)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "10px",
            cursor: "pointer",
            background: "rgba(255,255,255,0.08)",
          }}
        >
          <strong>{highlight(word?.hanzi || "-", query)}</strong>

          <div style={{ fontSize: "12px", opacity: 0.7 }}>
            {highlight(word?.pinyin || "", query)}
          </div>

          <div style={{ fontSize: "14px" }}>
            {highlight(word?.english || word?.meaning || "", query)}
          </div>
        </div>
      ))
    )}
  </div>
)}
        {query.trim() !== "" && results.length === 0 && (
          <p style={{ opacity: 0.6, textAlign: "center", marginTop: "20px" }}>
            No results found
          </p>
        )}
      </div>
      {/* POPUP MODAL */}
      {selectedWord && (
        <div
          onClick={() => setSelectedWord(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "linear-gradient(135deg, #1e293b, #0f172a)",
              padding: "30px",
              borderRadius: "20px",
              width: "300px",
              textAlign: "center",
              boxShadow: "0 0 30px rgba(34,211,238,0.3)",
            }}
          >
            <h2 style={{ fontSize: "40px", marginBottom: "10px", color: "white" }}>
              {selectedWord.hanzi}
            </h2>
            <p style={{ opacity: 0.7 }}>{selectedWord.pinyin}</p>
            <p style={{ marginBottom: "20px", fontWeight: "bold" }}>
              {selectedWord.english || selectedWord.meaning}
            </p>

            {/* Example sentence */}
            <div style={{ fontSize: "14px", opacity: 0.8 }}>
              {selectedWord.example && (
                <>
            <p>{selectedWord.example.hanzi}</p>
            <p style={{ opacity: 0.7 }}>
              {selectedWord.example.pinyin}
            </p>
            <p style={{ opacity: 0.6 }}>
              {selectedWord.example.english}
            </p>
          </>
        )}
            </div>

            <button
              onClick={() => setSelectedWord(null)}
              style={{
                marginTop: "20px",
                padding: "8px 16px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                background: "#22d3ee",
                color: "black",
                fontWeight: "bold",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}