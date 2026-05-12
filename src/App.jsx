import { useState, useEffect } from 'react';
import CodeInput from './components/CodeInput';
import MetricsPanel from './components/MetricsPanel';
import AnalysisReport from './components/AnalysisReport';
import './App.css';

function App() {
  const [code, setCode] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language: "python" }),
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const down = (e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleAnalyze(); };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, [code]);

  return (
    <div className="container">
      <header><h1>CodeCare <span className="badge">AI</span></h1></header>
      <CodeInput code={code} setCode={setCode} onAnalyze={handleAnalyze} loading={loading} />
      {results && (
        <div className="results-section">
          <MetricsPanel scores={results.scores} />
          <AnalysisReport reports={results.reports} />
        </div>
      )}
    </div>
  );
}
export default App;