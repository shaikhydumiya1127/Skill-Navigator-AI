import React from 'react';
import { User } from '../../types';
import Button from './Button';
import { useLanguage } from '../../contexts/LanguageContext';
import { languageOptions } from '../../translations';

interface HeaderProps {
    user: User | null;
    onLogout: () => void;
    onNavigateHome: () => void;
    onNavigateToAbout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onNavigateHome, onNavigateToAbout }) => {
  const { t, language, setLanguage } = useLanguage();
  
  return (
    <header className="bg-white shadow-md no-print">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <button onClick={onNavigateHome} className="flex items-center space-x-3 text-left">
            <svg className="w-10 h-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            <h1 className="text-2xl font-bold text-slate-800">NCVET Skill Navigator AI</h1>
        </button>
        <div className="flex items-center space-x-4">
             <button onClick={onNavigateToAbout} className="text-slate-600 font-semibold hover:text-indigo-600 transition-colors">
                {t('header.about')}
            </button>
            {user ? (
            <>
                <span className="text-slate-600 hidden sm:block">{t('header.welcome')}, <span className="font-semibold">{user.name}</span></span>
                 <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-slate-50 border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-auto p-2"
                    aria-label="Select language"
                >
                    {languageOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
                <Button onClick={onLogout} variant="secondary">{t('header.logout')}</Button>
            </>
            ) : (
                null
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;