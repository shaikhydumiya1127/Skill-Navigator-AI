
import React from 'react';
import { MarketInsights } from '../types';
import Card from './common/Card';
import { useLanguage } from '../contexts/LanguageContext';

interface MarketInsightsDisplayProps {
  insights: MarketInsights;
}

// FIX: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
const InsightItem: React.FC<{ icon: React.ReactElement; label: string; children: React.ReactNode }> = ({ icon, label, children }) => (
  <div>
    <div className="flex items-center">
      <div className="flex-shrink-0 mr-3 text-indigo-500">{icon}</div>
      <h4 className="font-semibold text-slate-600">{label}</h4>
    </div>
    <div className="pl-9 mt-1 text-slate-800">{children}</div>
  </div>
);

const MarketInsightsDisplay: React.FC<MarketInsightsDisplayProps> = ({ insights }) => {
  const { t } = useLanguage();

  return (
    <Card className="mb-8 bg-slate-100 border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 mr-3 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
        {t('marketInsights.title')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InsightItem
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
          label={t('marketInsights.jobDemand')}
        >
          <p className="font-bold text-green-600">{insights.jobDemand}</p>
        </InsightItem>
        <InsightItem
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
          label={t('marketInsights.salary')}
        >
          <p className="font-bold text-indigo-700">{insights.salaryRange}</p>
        </InsightItem>
        <InsightItem
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
          label={t('marketInsights.hiringCompanies')}
        >
          <ul className="list-disc list-inside">
            {insights.topHiringCompanies.map((company, index) => <li key={index}>{company}</li>)}
          </ul>
        </InsightItem>
        <InsightItem
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>}
          label={t('marketInsights.keySkills')}
        >
          <div className="flex flex-wrap gap-2 mt-1">
            {insights.keySkillsInDemand.map((skill, index) => (
              <span key={index} className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{skill}</span>
            ))}
          </div>
        </InsightItem>
      </div>
    </Card>
  );
};

export default MarketInsightsDisplay;
