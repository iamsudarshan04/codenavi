import { useState, useRef } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import {
  Search,
  Github,
  Star,
  GitFork,
  Activity,
  AlertTriangle,
  Lightbulb,
  FileCode,
  CheckCircle,
  Download,
  TerminalBox,
  BrainCircuit,
  PieChart as PieChartIcon
} from 'lucide-react';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip
} from 'recharts';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const dashboardRef = useRef(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const resp = await axios.get('http://localhost:8000/api/v1/analyze', {
        params: { repo_url: url }
      });
      setData(resp.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || 
        err.response?.data?.error || 
        'Failed to connect to the analysis engine. Ensure backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = async () => {
    if (!dashboardRef.current) return;
    try {
      const canvas = await html2canvas(dashboardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0f172a'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.repo_name}_analysis_report.pdf`);
    } catch (err) {
      console.error('PDF Export Error:', err);
      alert('Failed to export PDF');
    }
  };

  const getRiskColor = (level) => {
    return level?.includes('High') ? 'text-red-400 bg-red-400/10 border-red-400/50' : 'text-emerald-400 bg-emerald-400/10 border-emerald-400/50';
  };

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
      {/* Header Search Area */}
      <div className="flex flex-col items-center justify-center space-y-8 mb-16 text-center">
        <div className="flex items-center justify-center space-x-3 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          <BrainCircuit className="w-12 h-12 text-primary" />
          <h1>CodeNavi Analyzer</h1>
        </div>
        <p className="text-slate-400 max-w-xl text-lg">
          Paste a GitHub repository URL below to generate an AI-powered insights report ranging from code complexity to issue accumulation risk.
        </p>
        
        <form onSubmit={handleAnalyze} className="relative w-full max-w-2xl flex items-center">
          <Github className="absolute left-4 w-6 h-6 text-slate-500" />
          <input 
            type="text" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/owner/repo"
            className="w-full bg-surface border border-slate-700 rounded-full py-4 pl-14 pr-36 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-2xl text-lg text-slate-200 transition-all"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-blue-600 transition-colors text-white font-medium rounded-full px-6 flex items-center justify-center shadow-lg disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Analyze</span>
              </span>
            )}
          </button>
        </form>
        {error && (
          <div className="flex items-center space-x-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-lg border border-red-400/20">
            <AlertTriangle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Dashboard Result Payload */}
      {data && data.ml_analysis && (
        <div ref={dashboardRef} className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 bg-background p-4 rounded-xl">
          
          {/* Action Bar */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-800">
            <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
              <TerminalBox className="text-accent" />
              Analysis Dashboard
            </h2>
            <button 
              onClick={exportPDF}
              className="flex items-center space-x-2 bg-surfaceHighlight hover:bg-slate-600 px-4 py-2 rounded-lg transition-colors border border-slate-600"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Column 1: Repo Profile & AI Summary */}
            <div className="space-y-6">
              <div className="metric-card space-y-4 border-t-4 border-t-primary">
                <div>
                  <h3 className="text-xl font-bold text-white break-all">{data.full_name}</h3>
                  <a href={data.html_url} target="_blank" rel="noreferrer" className="text-primary text-sm hover:underline">View on GitHub ↗</a>
                </div>
                {data.description && <p className="text-slate-400 text-sm leading-relaxed">{data.description}</p>}
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                  <div className="flex items-center space-x-1.5 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium">{data.stars.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-slate-400">
                    <GitFork className="w-4 h-4" />
                    <span className="font-medium">{data.forks.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-slate-400">
                    <Activity className="w-4 h-4" />
                    <span className="font-medium">{data.open_issues.toLocaleString()} issues</span>
                  </div>
                </div>
              </div>

              <div className="metric-card bg-gradient-to-br from-surface to-[#241b3d] border-accent/30 border">
                <div className="flex items-center gap-2 mb-3">
                  <BrainCircuit className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold text-white">AI Executive Summary</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {data.ml_analysis.ai_summary || "No sufficient README available for AI summarization."}
                </p>
              </div>

              {/* Suggestions */}
              <div className="metric-card">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  <h3 className="font-semibold text-white">Improvement Suggestions</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-300">
                  {data.ml_analysis.health_score.score < 80 && (
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
                      Boost Health Score by actively closing stale issues and committing frequently.
                    </li>
                  )}
                  {data.ml_analysis.code_quality.overall < 8.0 && (
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
                      Refactor excessively long functions to improve code maintainability.
                    </li>
                  )}
                  {data.ml_analysis.issue_risk?.risk_level.includes("High") && (
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                      High issue accumulation risk detected. Focus heavily on documentation and immediate bug triage.
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    Enforce `{data.ml_analysis.code_quality.details.naming_consistency}` pattern strictly across all future pull requests.
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 2: Health & Risk & Complexity */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Health Score Gauge */}
                 <div className="metric-card flex flex-col items-center justify-center p-8">
                  <h3 className="font-semibold text-slate-200 mb-6 absolute top-4 left-6">Repository Health</h3>
                  
                  <div className="relative w-40 h-40">
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={[
                            { value: data.ml_analysis.health_score.score, name: "Score" },
                            { value: 100 - data.ml_analysis.health_score.score, name: "Gap" }
                          ]}
                          cx="50%" cy="50%"
                          startAngle={180} endAngle={0}
                          innerRadius={60} outerRadius={80}
                          paddingAngle={0}
                          dataKey="value"
                          stroke="none"
                        >
                          <Cell fill="#3b82f6" />
                          <Cell fill="#334155" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                      <span className="text-4xl font-black text-white">{data.ml_analysis.health_score.score}</span>
                      <span className="text-sm font-semibold text-primary">Grade {data.ml_analysis.health_score.grade}</span>
                    </div>
                  </div>
                 </div>

                 {/* Issue Prediction Badge */}
                 {data.ml_analysis.issue_risk && (
                   <div className="metric-card flex flex-col justify-center border-t-4 border-t-accent">
                     <h3 className="font-semibold text-slate-200 mb-4">ML Bug Risk Prediction</h3>
                     
                     <div className={cn("px-4 py-3 rounded-lg border flex items-center justify-between mb-4", getRiskColor(data.ml_analysis.issue_risk.risk_level))}>
                       <span className="font-bold text-lg">{data.ml_analysis.issue_risk.risk_level}</span>
                       <span className="text-sm font-medium">{(data.ml_analysis.issue_risk.confidence * 100).toFixed(1)}% Confident</span>
                     </div>

                     <div>
                       <span className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-2 block">Top contributing factors</span>
                       <div className="flex flex-wrap gap-2">
                         {data.ml_analysis.issue_risk.top_factors.map(f => (
                           <span key={f} className="text-xs bg-surfaceHighlight text-slate-300 px-2.5 py-1 rounded-md">
                             {f.replace(/_/g, ' ')}
                           </span>
                         ))}
                       </div>
                     </div>
                   </div>
                 )}
              </div>

              {/* Code Quality Breakdown */}
              <div className="metric-card">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-white">Code Quality Assessment</h3>
                    <div className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-bold font-mono">
                      OVERALL Grade: {data.ml_analysis.code_quality.grade} ({data.ml_analysis.code_quality.overall}/10)
                    </div>
                 </div>

                 <div className="space-y-5">
                    {[
                      { label: "Comment Ratio", val: data.ml_analysis.code_quality.comment_ratio_score, desc: data.ml_analysis.code_quality.details.comment_ratio },
                      { label: "Function Concision", val: data.ml_analysis.code_quality.function_length_score, desc: data.ml_analysis.code_quality.details.avg_function_length },
                      { label: "Naming Consistency", val: data.ml_analysis.code_quality.naming_convention_score, desc: data.ml_analysis.code_quality.details.naming_consistency },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-slate-300">{item.label}</span>
                          <span className="text-slate-400 text-xs">{item.desc}</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2.5">
                          <div 
                            className="bg-primary h-2.5 rounded-full transition-all duration-1000" 
                            style={{ width: `${(item.val / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Tech Stack Chips & Complexity Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="metric-card">
                  <div className="flex items-center gap-2 mb-4">
                    <PieChartIcon className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-white">Detected Stack</h3>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Languages</h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(data.ml_analysis.tech_stack.language_percentages).map(([lang, pct]) => (
                        <div key={lang} className="bg-slate-800 border border-slate-700 text-slate-200 text-sm px-3 py-1 rounded-full flex gap-2 items-center">
                          <span>{lang}</span>
                          <span className="text-slate-400 text-xs">{pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {(data.ml_analysis.tech_stack.frameworks.length > 0 || data.ml_analysis.tech_stack.inferred_tools.length > 0) && (
                    <div>
                      <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Frameworks & Tools</h4>
                      <div className="flex flex-wrap gap-2">
                        {data.ml_analysis.tech_stack.frameworks.map(fw => (
                          <div key={fw.name} className="bg-accent/20 border border-accent/40 text-accent text-sm px-3 py-1 rounded-full">
                            {fw.name}
                          </div>
                        ))}
                        {data.ml_analysis.tech_stack.inferred_tools.map(tool => (
                          <div key={tool} className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-sm px-3 py-1 rounded-full">
                            {tool}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="metric-card flex flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <FileCode className="w-5 h-5 text-blue-400" />
                    <h3 className="font-semibold text-white">Complexity Hotspots</h3>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-slate-400 uppercase bg-surfaceHighlight/50">
                        <tr>
                          <th className="px-3 py-2 rounded-tl-lg">File</th>
                          <th className="px-3 py-2">Size</th>
                          <th className="px-3 py-2 rounded-tr-lg text-right">Lines</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.ml_analysis.complexity.top_complex_files.length === 0 && (
                          <tr><td colSpan={3} className="px-3 py-4 text-center text-slate-500">No complex files found</td></tr>
                        )}
                        {data.ml_analysis.complexity.top_complex_files.map((file, i) => (
                          <tr key={i} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50">
                            <td className="px-3 py-2.5 font-medium text-slate-300 truncate max-w-[150px]" title={file.path}>{file.path.split('/').pop()}</td>
                            <td className="px-3 py-2.5 text-slate-400">{(file.size_bytes / 1024).toFixed(1)} KB</td>
                            <td className="px-3 py-2.5 text-right font-mono text-red-400">{file.lines}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-auto pt-4 text-xs text-slate-500 flex justify-between">
                    <span>Avg {data.ml_analysis.complexity.avg_file_size_lines} lines/file</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
