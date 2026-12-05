import React from 'react';
import { StoredUser, TrainingPathway } from '../../types';
import Button from '../common/Button';
import Card from '../common/Card';
import { useLanguage } from '../../contexts/LanguageContext';

interface DashboardProps {
    user: StoredUser;
    onGenerateNew: () => void;
    onViewPathway: (pathway: TrainingPathway) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onGenerateNew, onViewPathway }) => {
    const { t } = useLanguage();

    return (
        <div className="w-full max-w-5xl animate-fade-in mx-auto space-y-6">
            <Card>
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">{t('dashboard.welcome')}, {user.name}!</h1>
                        <p className="mt-1 text-slate-600">{t('dashboard.subtitle')}</p>
                    </div>
                    <div className="flex items-center">
                        <Button onClick={onGenerateNew} variant="primary">
                            {t('dashboard.generateNew')}
                        </Button>
                    </div>
                </div>
            </Card>

            {user.savedPathways && user.savedPathways.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {user.savedPathways.map(pathway => (
                        <Card key={pathway.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                            <div>
                                <h3 className="text-lg font-bold text-indigo-700">{pathway.pathwayTitle}</h3>
                                <p className="text-sm text-slate-500 mt-1 mb-3">
                                    {t('dashboard.savedOn')}: {new Date(pathway.createdAt).toLocaleDateString()}
                                </p>
                                <p className="text-sm text-slate-600 line-clamp-3">{pathway.summary}</p>
                            </div>
                            <div className="mt-4">
                                <Button onClick={() => onViewPathway(pathway)} variant="secondary" className="w-full">
                                    {t('dashboard.viewPathway')}
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="text-center border-2 border-dashed border-slate-200 py-12">
                    <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-slate-900">{t('dashboard.noSavedPathways.title')}</h3>
                    <p className="mt-1 text-sm text-slate-500">{t('dashboard.noSavedPathways.subtitle')}</p>
                </Card>
            )}
        </div>
    );
};

export default Dashboard;