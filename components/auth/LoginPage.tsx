import React, { useState } from 'react';
import { StoredUser } from '../../types';
import Input from '../common/Input';
import Button from '../common/Button';
import { loginUser } from '../../services/authService';
import { useLanguage } from '../../contexts/LanguageContext';
import { languageOptions } from '../../translations';


interface LoginPageProps {
  onLogin: (user: StoredUser) => void;
  onNavigateToRegister: () => void;
  onNavigateToForgotPassword: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onNavigateToRegister, onNavigateToForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const user = await loginUser(email, password);
      onLogin(user);
    } catch (err: any) {
      setError(t(err.message) || t('login.error.unknown'));
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
          <div className="flex justify-end mb-4 -mt-4 -mr-4">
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
          </div>

          <h2 className="text-center text-2xl font-bold text-slate-800 mb-2">{t('login.welcomeBack')}</h2>
          <p className="text-center text-slate-500 mb-6">{t('login.signInToContinue')}</p>
          {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={t('login.emailAddress')}
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
            <div>
                <Input
                label={t('login.password')}
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                />
                <div className="flex items-center justify-end -mt-2">
                    <button
                        type="button"
                        onClick={onNavigateToForgotPassword}
                        className="text-sm font-semibold text-indigo-600 hover:underline focus:outline-none"
                    >
                        {t('login.forgotPassword')}
                    </button>
                </div>
            </div>
            <div className="pt-2">
              <Button type="submit" className="w-full" disabled={!isFormValid || isLoading}>
                {isLoading ? t('login.signingIn') : t('login.signIn')}
              </Button>
            </div>
          </form>

          <p className="text-center text-sm text-slate-500 mt-8">
            {t('login.noAccount')}{' '}
            <button onClick={onNavigateToRegister} className="font-semibold text-indigo-600 hover:underline focus:outline-none">
              {t('login.signUp')}
            </button>
          </p>
        </div>
      </div>
  );
};

export default LoginPage;