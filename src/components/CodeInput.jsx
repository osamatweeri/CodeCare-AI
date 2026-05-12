export default function CodeInput({ code, setCode, onAnalyze, loading }) {
    return (
      <div className="editor-section">
        <textarea
          className="code-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste Python code here..."
        />
        <button onClick={onAnalyze} className="analyze-btn" disabled={loading}>
          {loading ? "Analyzing..." : "Run 5-Agent Analysis (Cmd+Enter)"}
        </button>
      </div>
    );
  }