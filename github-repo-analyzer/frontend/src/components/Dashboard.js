import React, { useRef } from 'react';
import { 
  Star, 
  GitFork, 
  FileText, 
  Download, 
  AlertTriangle, 
  CheckCircle,
  TrendingUp,
  Code,
  Package,
  BarChart3,
  Lightbulb
} from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import RepoHeaderCard from './RepoHeaderCard';
import AISummaryCard from './AISummaryCard';
import HealthScoreCard from './HealthScoreCard';
import CodeQualityCard from './CodeQualityCard';
import TechStackCard from './TechStackCard';
import ComplexityTable from './ComplexityTable';
import IssueRiskCard from './IssueRiskCard';
import AISuggestionsCard from './AISuggestionsCard';

const Dashboard = ({ analysisData, onBack }) => {
  const dashboardRef = useRef(null);

  const exportToPDF = async () => {
    try {
      const jsPDF = (await import('jspdf')).default;
      const html2canvas = (await import('html2canvas')).default;
      
      const element = dashboardRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#0f172a',
        logging: false,
      });
      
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

      pdf.save(`${analysisData.repository.name}-analysis-report.pdf`);
    } catch (error) {
      console.error('Error exporting to PDF:', error);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <div className="bg-dark-surface border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="text-dark-text-secondary hover:text-dark-text transition-colors"
            >
              ← Back to Analyzer
            </button>
            <button
              onClick={exportToPDF}
              className="flex items-center space-x-2 bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div ref={dashboardRef} className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Repository Header */}
        <RepoHeaderCard repository={analysisData.repository} />

        {/* AI Summary */}
        <AISummaryCard summary={analysisData.aiSummary} />

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HealthScoreCard healthScore={analysisData.healthScore} />
          <CodeQualityCard codeQuality={analysisData.codeQuality} />
        </div>

        {/* Tech Stack */}
        <TechStackCard techStack={analysisData.techStack} />

        {/* Complexity Analysis */}
        <ComplexityTable complexity={analysisData.complexity} />

        {/* Risk Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IssueRiskCard riskAnalysis={analysisData.riskAnalysis} />
          <AISuggestionsCard suggestions={analysisData.suggestions} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
