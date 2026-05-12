export default function AnalysisReport({ reports }) {
    return (
      <div className="reports-column">
        {Object.entries(reports).map(([agent, text]) => (
          <div key={agent} className="report-box">
            <h3>{agent.toUpperCase()} AGENT</h3>
            <p className="report-text">{text}</p>
          </div>
        ))}
      </div>
    );
  }