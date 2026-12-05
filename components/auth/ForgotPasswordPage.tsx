import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { useLanguage } from '../../contexts/LanguageContext';

interface ForgotPasswordPageProps {
  onNavigateToLogin: () => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigateToLogin }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Simulate sending a reset link
    setIsSubmitted(true);
  };
  
  const isFormValid = email.trim() !== '';

  return (
      <div className="w-full max-w-md">
        <div className="mb-4">
            <button 
                onClick={onNavigateToLogin} 
                className="flex items-center space-x-2 text-slate-600 font-semibold hover:text-indigo-600 transition-colors"
                aria-label={t('forgotPassword.backToLoginAria')}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                <span>{t('forgotPassword.backToLogin')}</span>
            </button>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
          {isSubmitted ? (
            <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                    <svg className="h-6 w-6 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-center text-2xl font-bold text-slate-800 mt-4 mb-2">{t('forgotPassword.submitted.title')}</h2>
                <p className="text-center text-slate-500 mb-6" dangerouslySetInnerHTML={{ __html: t('forgotPassword.submitted.subtitle', { email: `<span class="font-semibold">${email}</span>` }) }} />
                <Button onClick={onNavigateToLogin} className="w-full">
                    {t('forgotPassword.submitted.backToSignIn')}
                </Button>
            </div>
          ) : (
            <>
              <h2 className="text-center text-2xl font-bold text-slate-800 mb-2">{t('forgotPassword.title')}</h2>
              <p className="text-center text-slate-500 mb-6">
                {t('forgotPassword.subtitle')}
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label={t('forgotPassword.email.label')}
                  name="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
                <div className="pt-2">
                  <Button type="submit" className="w-full" disabled={!isFormValid}>
                    {t('forgotPassword.sendResetLink')}
                  </Button>
                </div>
              </form>
              <p className="text-center text-sm text-slate-500 mt-6">
                {t('forgotPassword.rememberPassword')}{' '}
                <button onClick={onNavigateToLogin} className="font-semibold text-indigo-600 hover:underline focus:outline-none">
                  {t('forgotPassword.signIn')}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
  );
};

export default ForgotPasswordPage;