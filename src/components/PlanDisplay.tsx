import ReactMarkdown from 'react-markdown';

interface PlanDisplayProps {
  content: string;
}

export default function PlanDisplay({ content }: PlanDisplayProps) {
  if (!content) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 bg-slate-950/80 border border-slate-800 rounded-xl p-8 shadow-2xl backdrop-blur-sm animate-in fade-in duration-700 slide-in-from-bottom-8">
      <div className="prose prose-invert prose-lime max-w-none 
        prose-h2:text-lime-400 prose-h2:border-b prose-h2:border-slate-800 prose-h2:pb-2 
        prose-strong:text-lime-200
        prose-table:border-collapse prose-th:border prose-th:border-slate-700 prose-th:bg-slate-900 prose-th:p-3 prose-th:text-lime-400
        prose-td:border prose-td:border-slate-700 prose-td:p-3
        ">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-800 text-center">
        <button 
          onClick={() => window.print()}
          className="text-slate-400 hover:text-lime-400 text-sm transition-colors"
        >
          Plan drucken / Als PDF speichern
        </button>
      </div>
    </div>
  );
}