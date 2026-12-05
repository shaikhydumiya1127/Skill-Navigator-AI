import React from 'react';
import Card from '../common/Card';
import Features from '../common/Features';
import { useLanguage } from '../../contexts/LanguageContext';

interface AboutPageProps {
    onBack: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
    const { t } = useLanguage();

    return (
        <div className="w-full animate-fade-in">
             <div className="max-w-4xl mx-auto mb-4">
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
            <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-slate-100 max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-slate-800 text-center mb-4">{t('about.title')}</h1>
                <p className="text-center text-lg text-slate-600 mb-10">{t('about.subtitle')}</p>

                <Card className="mb-8 border-l-4 border-indigo-500 bg-indigo-50">
                    <h2 className="text-2xl font-bold text-indigo-800 mb-3">{t('about.mission.title')}</h2>
                    <p className="text-slate-700">
                        {t('about.mission.description')}
                    </p>
                </Card>

                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">{t('about.whoWeAre.title')}</h2>
                        <p className="text-slate-600 mb-4" dangerouslySetInnerHTML={{ __html: t('about.whoWeAre.description1')}} />
                         <p className="text-slate-600">
                            {t('about.whoWeAre.description2')}
                        </p>
                    </Card>
                     <Card>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">{t('about.technology.title')}</h2>
                        <p className="text-slate-600 mb-4">
                            {t('about.technology.description1')}
                        </p>
                        <p className="text-slate-600">
                            {t('about.technology.description2')}
                        </p>
                    </Card>
                </div>
            </div>
            <Features />
        </div>
    );
};

export default AboutPage;