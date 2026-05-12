export default function MetricsPanel({ scores }) {
    return (
      <div className="scores-row">
        {Object.entries(scores).map(([label, val]) => (
          <div key={label} className="score-card">
            <div className="score-label">{label}</div>
            <div className="score-value">{val}%</div>
          </div>
        ))}
      </div>
    );
  }