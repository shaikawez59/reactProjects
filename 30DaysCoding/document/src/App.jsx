import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [document, setDocument] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!loading && input.trim() !== "") {
      setLoading(true);
      insertText();
      setInput("");
    }
  };

  const insertText = () => {
    const newDoc = `<span class="highlight">${input}</span>`;
    setDocument((prevDoc) => {
      return prevDoc + newDoc;
    });
    removeHighlighter();
  };

  const removeHighlighter = () => {
    setTimeout(() => {
      setDocument((prevDoc) => {
        const docWithoutHightlight = prevDoc.replace(
          /class="highlight"/g,
          `class=""`
        );
        setLoading(false);
        return docWithoutHightlight;
      });
    }, 2000);
  };

  return (
    <>
      <main>
        <div className="container">
          <textarea
            disabled={loading}
            onKeyDown={(evt) => {
              if (evt.key === "Enter") {
                evt.preventDefault();
                handleSubmit(evt);
              }
            }}
            rows={3}
            value={input}
            onChange={(evt) => {
              setInput(evt.target.value);
            }}
          ></textarea>
          {loading && (
            <div className="loading">
              <div className="spinner"></div>
              <span>Highlighting text...</span>
            </div>
          )}
          <div className="output">
            <p>Document</p>
            {document && (
              <div
                className="document"
                dangerouslySetInnerHTML={{ __html: document }}
              ></div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
