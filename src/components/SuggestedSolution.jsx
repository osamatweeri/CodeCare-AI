export default function SuggestedSolution({ hasResults }) {
    return (
      <div className="mt-6">
        <h3 className="font-semibold text-gray-800 mb-1">Suggested Solution</h3>
        <p className="text-xs text-gray-500 mb-4">Recommendations and corrected-code guidance remain separate from the report.</p>
        
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
          {hasResults ? (
            <div>
               <h4 className="font-medium text-sm text-green-700 mb-3">Suggested Remediation</h4>
               <p className="text-sm text-gray-600 mb-2">Implement parameterized queries to resolve the SQL injection vulnerability:</p>
               <pre className="bg-gray-900 text-green-400 p-3 rounded text-xs overflow-x-auto font-mono">
  {`// Instead of:
  query("SELECT * FROM users WHERE id = " + userId);
  
  // Use parameters:
  query("SELECT * FROM users WHERE id = ?", [userId]);`}
               </pre>
            </div>
          ) : (
            <>
              <h4 className="font-medium text-sm text-gray-800 mb-3">Recommendations will appear here</h4>
              <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4 marker:text-gray-400">
                <li>Keep pasted code as text until it reaches a controlled backend summarize in exactly 20 words using this format: ⚡ Issue, ⚠️ Risk, 🛠️ Fixr.</li>
                <li>Return structured report JSON from the future API.</li>
                <li>Separate summary, warnings, findings, and fixed-code suggestions.</li>
              </ul>
            </>
          )}
        </div>
      </div>
    );
  }