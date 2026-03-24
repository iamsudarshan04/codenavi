import React, { useRef, useEffect } from 'react';
import useAnalysis from '../hooks/useAnalysis';
import ComplexityTable from '../components/ComplexityTable';
import HealthScoreCard from '../components/HealthScoreCard';
import CodeQualityCard from '../components/CodeQualityCard';
import TechStackCard from '../components/TechStackCard';
import IssueRiskCard from '../components/IssueRiskCard';

const Dashboard = ({ repoUrl, onBack }) => {
  const dashboardRef = useRef(null);
  const { data, loading, error, analyze } = useAnalysis();

  useEffect(() => {
    if (repoUrl) analyze(repoUrl).catch(() => {});
  }, [repoUrl, analyze]);

  const exportToPDF = async () => {
    try {
      const { jsPDF } = await import('jspdf');
      const html2canvas = (await import('html2canvas')).default;
      const element = dashboardRef.current;
      const canvas = await html2canvas(element, { scale: 2, logging: false });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${data?.repository?.name || 'report'}-analysis.pdf`);
    } catch (err) {
      console.error('Export failed', err);
    }
  };

  if (loading) return <div className="p-6">Loading analysis…</div>;
  if (error) return <div className="p-6 text-red-400">Error: {String(error)}</div>;
  if (!data) return <div className="p-6">No analysis yet. Enter a repository to begin.</div>;

  const repo = data.repository || {};
  const ai = data.aiSummary || {};

  return (
    <div className="min-h-screen bg-dark-bg">
      <div className="bg-dark-surface border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="text-dark-text-secondary">← Back</button>
            <div className="flex items-center space-x-2">
              <button onClick={exportToPDF} className="bg-accent px-3 py-1 rounded text-white">Export PDF</button>
            </div>
          </div>
        </div>
      </div>

      <div ref={dashboardRef} className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Inlined Repo Header */}
        <div className="bg-dark-surface rounded-xl border border-dark-border p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-dark-text">{repo.name}</h1>
              <p className="text-dark-text-secondary">by {repo.owner}</p>
            </div>
            <a href={repo.url} target="_blank" rel="noreferrer" className="text-accent">View on GitHub</a>
          </div>

          {repo.description && <p className="text-dark-text mb-6">{repo.description}</p>}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-lg font-semibold text-dark-text">{repo.stars?.toLocaleString?.() ?? repo.stars}</div>
              <div className="text-xs text-dark-text-secondary">Stars</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-dark-text">{repo.forks?.toLocaleString?.() ?? repo.forks}</div>
              <div className="text-xs text-dark-text-secondary">Forks</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-dark-text">{repo.language || 'N/A'}</div>
              <div className="text-xs text-dark-text-secondary">Language</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-dark-text">{new Date(repo.created_at).getFullYear()}</div>
              <div className="text-xs text-dark-text-secondary">Created</div>
            </div>
          </div>
        </div>

        {/* Inlined AI Summary */}
        <div className="bg-gradient-to-r from-accent/10 to-purple-500/10 rounded-xl border border-accent/20 p-6">
          <h2 className="text-xl font-bold text-dark-text mb-3">AI Analysis Summary</h2>
          <p className="text-dark-text leading-relaxed mb-4">{ai.overview || data.ai_summary || 'No summary available.'}</p>
          {ai.keyPoints && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {ai.keyPoints.map((p, i) => (
                <li key={i} className="text-dark-text-secondary text-sm">• {p}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HealthScoreCard healthScore={data.healthScore || data.scores?.health} />
          <CodeQualityCard codeQuality={data.codeQuality || data.scores?.quality} />
        </div>

        <TechStackCard techStack={data.techStack || data.tech_stack} />

        <ComplexityTable complexity={data.complexity || data.complexity_metrics} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IssueRiskCard riskAnalysis={data.riskAnalysis || data.riskAnalysis || data.risk_analysis} />

          {/* Inlined Suggestions */}
          <div className="bg-dark-surface rounded-xl border border-dark-border p-6">
            <h3 className="text-xl font-bold text-dark-text mb-4">AI Improvement Suggestions</h3>
            {(data.suggestions?.items || []).map((s, idx) => (
              <div key={idx} className="bg-dark-bg rounded-lg p-4 border border-dark-border mb-3">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-medium text-dark-text">{s.title}</h4>
                    <p className="text-xs text-dark-text-secondary">{s.description}</p>
                  </div>
                  <span className="text-xs text-dark-text-secondary">{s.priority}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
