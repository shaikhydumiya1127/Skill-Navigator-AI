import React, { useState, useMemo } from 'react';
import { LearnerProfile, ExamPlan } from '../../types';
import { COMPETITIVE_EXAMS } from '../../constants';
import { generateExamPlan } from '../../services/geminiService';
import Button from '../common/Button';
import Select from '../common/Select';
import Spinner from '../common/Spinner';
import Card from '../common/Card';
import { useLanguage } from '../../contexts/LanguageContext';

interface ExamPrepHubProps {
  learnerProfile: LearnerProfile;
  onBackToPathway: () => void;
}

const StarIcon: React.FC<{ filled: boolean; onClick: (e: React.MouseEvent) => void; }> = ({ filled, onClick }) => (
    <button 
        onClick={onClick} 
        className="focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-full p-1" 
        aria-label={filled ? "Remove priority" : "Mark as priority"}
    >
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-colors ${filled ? 'text-amber-400 fill-current' : 'text-slate-400 hover:text-amber-400'}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    </button>
);


const ExamPrepHub: React.FC<ExamPrepHubProps> = ({ learnerProfile, onBackToPathway }) => {
  const [selectedExam, setSelectedExam] = useState<string>('');
  const [examPlan, setExamPlan] = useState<ExamPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showPriorityOnly, setShowPriorityOnly] = useState<boolean>(false);
  const { t } = useLanguage();

  const translatedExams = useMemo(() => {
    return COMPETITIVE_EXAMS.map(exam => ({
        ...exam,
        translatedName: t(`constants.competitive_exams.${exam.key}`)
    }));
  }, [t]);

  const relevantExams = useMemo(() => {
    const relevant = translatedExams.filter(exam => 
      exam.field.some(f => learnerProfile.careerAspiration.toLowerCase().includes(f.toLowerCase())) ||
      exam.field.includes(learnerProfile.academicBackground)
    );
    return relevant.length > 0 ? relevant : translatedExams;
  }, [learnerProfile, translatedExams]);


  const allExamOptions = useMemo(() => {
      return ['', ...relevantExams.map(e => e.translatedName)];
  }, [relevantExams]);

  const handleSubmit = async () => {
    if (!selectedExam) {
      setError(t('examHub.error.selectExam'));
      return;
    }
    setIsLoading(true);
    setError(null);
    setExamPlan(null);
    try {
      const originalExam = translatedExams.find(e => e.translatedName === selectedExam);
      const plan = await generateExamPlan(originalExam?.name || selectedExam, learnerProfile);
      
      const augmentedPlan: ExamPlan = {
          ...plan,
          studyPlan: plan.studyPlan.map(step => ({ ...step, priority: false })),
          practiceQuestions: plan.practiceQuestions.map(q => ({ ...q, priority: false })),
      };
      setExamPlan(augmentedPlan);

    } catch (err) {
      setError(t('examHub.error.failed'));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStudyPriority = (index: number) => {
    setExamPlan(prevPlan => {
        if (!prevPlan) return null;
        const newStudyPlan = [...prevPlan.studyPlan];
        newStudyPlan[index] = { ...newStudyPlan[index], priority: !newStudyPlan[index].priority };
        return { ...prevPlan, studyPlan: newStudyPlan };
    });
  };

  const handleToggleQuestionPriority = (index: number) => {
    setExamPlan(prevPlan => {
        if (!prevPlan) return null;
        const newQuestions = [...prevPlan.practiceQuestions];
        newQuestions[index] = { ...newQuestions[index], priority: !newQuestions[index].priority };
        return { ...prevPlan, practiceQuestions: newQuestions };
    });
  };

  const handleDownload = () => {
    if (!examPlan) return;

    let content = `${t('examHub.plan.title', { examName: examPlan.examName })}\n`;
    content += `===================================\n\n`;

    content += `${t('examHub.plan.roadmap').toUpperCase()}\n`;
    content += `-----------------\n`;
    examPlan.studyPlan.forEach(step => {
      content += `Topic: ${step.topic} (${step.duration}) ${step.priority ? '[PRIORITY]' : ''}\n`;
      content += `Details: ${step.details}\n\n`;
    });

    content += `\n${t('examHub.plan.books').toUpperCase()}\n`;
    content += `-----------------------\n`;
    examPlan.studyMaterials.books.forEach(book => {
      content += `- ${book}\n`;
    });
    content += `\n${t('examHub.plan.courses').toUpperCase()}:\n`;
    examPlan.studyMaterials.onlineCourses.forEach(course => {
      content += `- ${course}\n`;
    });

    content += `\n\n${t('examHub.plan.questions').toUpperCase()}\n`;
    content += `--------------------\n`;
    examPlan.practiceQuestions.forEach((qa, i) => {
      content += `${t('examHub.plan.question', { index: (i + 1).toString() })}: ${qa.question} ${qa.priority ? '[PRIORITY]' : ''}\n`;
      content += `${t('examHub.plan.answer')} ${qa.answer}\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileName = `study-plan-${examPlan.examName.replace(/\s+/g, '-')}.txt`;
    link.download = fileName.toLowerCase();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center p-8">
          <Spinner />
          <h2 className="text-xl font-semibold text-slate-700 mt-4">{t('examHub.generating')}</h2>
        </div>
      );
    }
    if (error) {
       return (
        <div className="text-center p-8">
            <h2 className="text-xl font-semibold text-red-600">{t('examHub.error.title')}</h2>
            <p className="text-slate-500 mt-2">{error}</p>
        </div>
      );
    }
    if (examPlan) {
      const visibleStudyPlan = examPlan.studyPlan
        .map((step, index) => ({ ...step, originalIndex: index }))
        .filter(step => !showPriorityOnly || step.priority)
        .sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0));

      const visiblePracticeQuestions = examPlan.practiceQuestions
        .map((qa, index) => ({ ...qa, originalIndex: index }))
        .filter(qa => !showPriorityOnly || qa.priority)
        .sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0));

      return (
        <div className="space-y-6 p-1 md:p-4 animate-fade-in">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-800">{t('examHub.plan.title', { examName: examPlan.examName })}</h2>
                <div className="mt-4 flex justify-center items-center space-x-2">
                    <input
                        type="checkbox"
                        id="priority-toggle"
                        checked={showPriorityOnly}
                        onChange={() => setShowPriorityOnly(!showPriorityOnly)}
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <label htmlFor="priority-toggle" className="text-sm font-medium text-slate-700">{t('examHub.showPriorityOnly')}</label>
                </div>
            </div>
            
            <Card>
                <h3 className="text-xl font-bold text-indigo-700 mb-3">{t('examHub.plan.roadmap')}</h3>
                <ul className="space-y-3">
                    {visibleStudyPlan.map((step, i) => (
                        <li key={i} className="p-3 bg-slate-50 rounded-md flex items-start justify-between">
                            <div className="flex-grow">
                                <p className="font-semibold text-slate-800">{step.topic} <span className="text-sm font-normal text-slate-500">({step.duration})</span></p>
                                <p className="text-slate-600 text-sm mt-1">{step.details}</p>
                            </div>
                             <div className="ml-4 flex-shrink-0">
                                <StarIcon filled={!!step.priority} onClick={() => handleToggleStudyPriority(step.originalIndex)} />
                            </div>
                        </li>
                    ))}
                    {visibleStudyPlan.length === 0 && showPriorityOnly && (
                        <p className="text-slate-500 text-sm text-center py-4">{t('examHub.noPriorityItems')}</p>
                    )}
                </ul>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-4">
                    <h3 className="text-xl font-bold text-indigo-700 px-1">{t('examHub.plan.books')}</h3>
                    {examPlan.studyMaterials.books.map((book, i) => 
                        <Card key={i} className="p-3">
                            <p className="text-slate-700 text-sm">{book}</p>
                        </Card>
                    )}
                </div>
                 <div className="space-y-4">
                    <h3 className="text-xl font-bold text-indigo-700 px-1">{t('examHub.plan.courses')}</h3>
                    {examPlan.studyMaterials.onlineCourses.map((course, i) => 
                        <Card key={i} className="p-3">
                             <p className="text-slate-700 text-sm">{course}</p>
                        </Card>
                    )}
                </div>
            </div>

            <Card>
                <h3 className="text-xl font-bold text-indigo-700 mb-3">{t('examHub.plan.questions')}</h3>
                <div className="space-y-4">
                    {visiblePracticeQuestions.map((qa, i) => (
                         <Card key={i} className="p-3 bg-slate-50 !shadow-sm border-slate-200">
                             <details className="group">
                                <summary className="font-semibold text-slate-800 cursor-pointer flex justify-between items-start">
                                    <span>{t('examHub.plan.question', { index: (i + 1).toString() })}: {qa.question}</span>
                                     <div className="ml-4 flex-shrink-0">
                                        <StarIcon filled={!!qa.priority} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleToggleQuestionPriority(qa.originalIndex); }} />
                                    </div>
                                </summary>
                                <div className="mt-2 pt-2 border-t border-slate-200 text-slate-600 text-sm">
                                    <strong>{t('examHub.plan.answer')}</strong> {qa.answer}
                                </div>
                            </details>
                         </Card>
                    ))}
                    {visiblePracticeQuestions.length === 0 && showPriorityOnly && (
                         <p className="text-slate-500 text-sm text-center py-4">{t('examHub.noPriorityItems')}</p>
                    )}
                </div>
            </Card>
            
        </div>
      );
    }

    return (
        <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-slate-800">{t('examHub.form.title')}</h2>
            <p className="text-slate-500 mt-2 mb-6">{t('examHub.form.subtitle')}</p>
            <div className="max-w-md mx-auto">
                <Select
                    label={t('examHub.form.label')}
                    name="exam"
                    value={selectedExam}
                    onChange={(e) => setSelectedExam(e.target.value)}
                    options={allExamOptions}
                />
            </div>
            <Button onClick={handleSubmit} disabled={!selectedExam} className="mt-4">
                {t('examHub.form.button')}
            </Button>
        </div>
    );
  };


  return (
    <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">{t('examHub.title')}</h1>
        <div className="flex items-center space-x-2">
            {examPlan && <Button onClick={handleDownload} variant="secondary">{t('examHub.downloadPlan')}</Button>}
            <Button onClick={onBackToPathway} variant="secondary">
                {t('examHub.backToPathway')}
            </Button>
        </div>
      </div>
      {renderContent()}
    </div>
  );
};

export default ExamPrepHub;
