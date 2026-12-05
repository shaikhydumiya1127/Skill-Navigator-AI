import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import Card from '../common/Card';

interface ContactPageProps {
    onBack: () => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onBack }) => {
    const { t } = useLanguage();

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
                <h1 className="text-4xl font-bold text-slate-800 text-center mb-2">{t('contactPage.title')}</h1>
                <p className="text-center text-slate-500 mb-10">{t('contactPage.subtitle')}</p>

                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <h2 className="text-xl font-bold text-slate-800 mb-3">{t('contactPage.addressTitle')}</h2>
                        <p className="text-slate-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: t('contactPage.address')}} />
                    </Card>
                     <Card>
                        <h2 className="text-xl font-bold text-slate-800 mb-3">{t('contactPage.phoneTitle')}</h2>
                        <p className="text-slate-600">{t('contactPage.phone')}</p>
                        
                        <h2 className="text-xl font-bold text-slate-800 mt-6 mb-3">{t('contactPage.emailTitle')}</h2>
                        <p className="text-slate-600">{t('contactPage.email')}</p>
                    </Card>
                </div>
                
                 <div className="mt-8 text-center bg-slate-100 p-4 rounded-lg">
                    <p className="text-sm text-slate-600">{t('contactPage.note')}</p>
                 </div>
            </div>
        </div>
    );
};

export default ContactPage;