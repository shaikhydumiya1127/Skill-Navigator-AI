
import React from 'react';
import { PathwayStep } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface PathwayGraphProps {
  steps: PathwayStep[];
  // FIX: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
  icons: { [key: string]: React.ReactElement };
}

const PathwayGraph: React.FC<PathwayGraphProps> = ({ steps, icons }) => {
  const { t } = useLanguage();
  return (
    <div className="mb-10 w-full overflow-x-auto pb-4">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">{t('pathwayGraph.title')}</h2>
      <div className="flex items-start justify-center min-w-max px-4">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center w-32 sm:w-40 text-center mx-2 shrink-0">
              <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-indigo-200">
                <div className="transform scale-125">{icons[step.stage]}</div>
              </div>
              <p className="mt-3 font-semibold text-sm text-slate-700 h-10 flex items-center">{step.stage}</p>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-auto h-1.5 bg-slate-300 rounded-full self-center" style={{ transform: 'translateY(-1.25rem)', minWidth: '3rem' }}></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default PathwayGraph;
