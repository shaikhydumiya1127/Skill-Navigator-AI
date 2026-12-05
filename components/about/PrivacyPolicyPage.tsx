import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface PrivacyPolicyPageProps {
    onBack: () => void;
}

const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
    const { t } = useLanguage();

    const sections = [
        'introduction',
        'informationWeCollect',
        'howWeUseInfo',
        'dataSharing',
        'dataSecurity',
        'yourRights',
        'changes',
        'contact'
    ];

    return (
        <div className="w-full max-w-4xl animate-fade-in mx-auto">
             <div className="mb-4">
                 <button 
                    onClick={onBack} 
                    className="flex items-center space-x-2 text-slate-600 font-semibold hover:text-indigo-600 transition-colors"
                    aria-label={t('common.backAria')}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>{t('common.back')}</span>
                </button>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-slate-100">
                <h1 className="text-4xl font-bold text-slate-800 text-center mb-2">{t('privacyPolicy.title')}</h1>
                <p className="text-center text-sm text-slate-500 mb-10">{t('privacyPolicy.lastUpdated')}</p>

                {sections.map(section => (
                    <div key={section} className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">{t(`privacyPolicy.${section}.title`)}</h2>
                        <div className="space-y-4 text-slate-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: t(`privacyPolicy.${section}.content`) }} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
