import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { registerUser } from '../../services/authService';
import { useLanguage } from '../../contexts/LanguageContext';

interface RegistrationPageProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
}

const RegistrationPage: React.FC<RegistrationPageProps> = ({ onRegister, onNavigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
        setError(t('register.error.allFieldsRequired'));
        return;
    }
    
    setIsLoading(true);
    try {
        await registerUser(name, email, password);
        alert(t('register.alert.success'));
        onRegister();
    } catch (err: any) {
        setError(t(err.message) || t('register.error.unknown'));
    } finally {
        setIsLoading(false);
    }
  };

  const isFormValid = name.trim() !== '' && email.trim() !== '' && password.trim() !== '';

  return (
      <div className="w-full max-w-md">
        <div className="mb-4">
            <button 
                onClick={onNavigateToLogin} 
                className="flex items-center space-x-2 text-slate-600 font-semibold hover:text-indigo-600 transition-colors"
                aria-label={t('register.backToLoginAria')}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                <span>{t('register.backToLogin')}</span>
            </button>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
          <h2 className="text-center text-2xl font-bold text-slate-800 mb-2">{t('register.title')}</h2>
          <p className="text-center text-slate-500 mb-6">{t('register.subtitle')}</p>
          {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={t('register.name.label')}
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('register.name.placeholder')}
              required
            />
            <Input
              label={t('register.email.label')}
              name="email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
            <Input
              label={t('register.password.label')}
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <div className="pt-2">
              <Button type="submit" className="w-full" disabled={!isFormValid || isLoading}>
                {isLoading ? t('register.creatingAccount') : t('register.createAccount')}
              </Button>
            </div>
          </form>
          <p className="text-center text-sm text-slate-500 mt-6">
            {t('register.alreadyHaveAccount')}{' '}
            <button onClick={onNavigateToLogin} className="font-semibold text-indigo-600 hover:underline focus:outline-none">
              {t('register.signIn')}
            </button>
          </p>
        </div>
      </div>
  );
};

export default RegistrationPage;