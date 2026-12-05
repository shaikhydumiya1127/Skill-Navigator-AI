

import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface FooterProps {
    onNavigateToAbout: () => void;
    onNavigateToPrivacy: () => void;
    onNavigateToContact: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateToAbout, onNavigateToPrivacy, onNavigateToContact }) => {
  const { t } = useLanguage();
  return (
    <footer className="bg-white mt-auto no-print">
      <div className="container mx-auto px-6 py-4 text-center text-slate-500">
        <div className="flex justify-center space-x-4 mb-2">
             <button onClick={onNavigateToAbout} className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">{t('footer.about')}</button>
             <span className="text-slate-300">|</span>
             <button onClick={onNavigateToPrivacy} className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">{t('footer.privacy')}</button>
             <span className="text-slate-300">|</span>
             <button onClick={onNavigateToContact} className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">{t('footer.contact')}</button>
        </div>
        <p>{t('footer.copyright', { year: new Date().getFullYear().toString() })}</p>
        <p className="text-sm mt-1">{t('footer.poweredBy')}</p>
      </div>
    </footer>
  );
};

export default Footer;