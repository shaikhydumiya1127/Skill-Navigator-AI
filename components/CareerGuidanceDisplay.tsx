
import React from 'react';
import { CareerGuidance } from '../types';
import Card from './common/Card';
import { useLanguage } from '../contexts/LanguageContext';

interface CareerGuidanceDisplayProps {
  guidance: CareerGuidance;
}

const RoadmapItem: React.FC<{ icon: React.ReactElement, title: string, items: string[] }> = ({ icon, title, items }) => (
    <details className="p-4 bg-slate-50 rounded-lg group" open>
        <summary className="font-semibold text-slate-800 cursor-pointer flex items-center">
            <span className="mr-3 text-indigo-600">{icon}</span>
            {title}
        </summary>
        <div className="mt-3 pt-3 border-t border-slate-200 text-slate-600 text-sm">
            <ul className="list-disc list-inside space-y-2">
                {items.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        </div>
    </details>
);


const CareerGuidanceDisplay: React.FC<CareerGuidanceDisplayProps> = ({ guidance }) => {
  const { t } = useLanguage();
  const { companyAnalyses, recommendedCompany } = guidance;

  return (
    <Card className="mb-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 mr-3 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.122-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.122-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        {t('careerGuidance.title')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <h3 className="font-bold text-slate-700 mb-3">{t('careerGuidance.companiesAndSectors')}</h3>
            <div className="space-y-2">
                {companyAnalyses.map((company, index) => (
                    <div key={index} className="flex justify-between items-center bg-slate-100 p-3 rounded-md text-sm">
                        <span className="font-semibold text-slate-800">{company.name}</span>
                        <span className="text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full font-medium">{company.sector}</span>
                    </div>
                ))}
            </div>
        </div>

        <Card className="bg-indigo-50 border-indigo-200">
            <h3 className="font-bold text-slate-700 mb-2">
                <span className="bg-indigo-600 text-white text-xs font-bold mr-2 px-2.5 py-1 rounded-full">{t('careerGuidance.topPick')}</span>
                {t('careerGuidance.recommendedCompany')}
            </h3>
            <p className="text-2xl font-bold text-indigo-800">{recommendedCompany.name}</p>
            <p className="text-sm text-slate-600 italic mt-2">"{recommendedCompany.rationale}"</p>
        </Card>
      </div>

      <div className="mt-6">
        <h3 className="font-bold text-slate-700 mb-3 text-lg">{t('careerGuidance.roadmap', { companyName: recommendedCompany.name })}</h3>
        <div className="space-y-4">
            <RoadmapItem 
                title={t('careerGuidance.skillsToHighlight')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>}
                items={recommendedCompany.jobStrategy.skillsToHighlight}
            />
            <RoadmapItem 
                title={t('careerGuidance.interviewPrep')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                items={recommendedCompany.jobStrategy.interviewPrep}
            />
             <RoadmapItem 
                title={t('careerGuidance.networkingTips')}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>}
                items={recommendedCompany.jobStrategy.networkingTips}
            />
        </div>
      </div>

    </Card>
  );
};

export default CareerGuidanceDisplay;
