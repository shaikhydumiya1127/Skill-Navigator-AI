
import React, { useState, useEffect } from 'react';
import Button from './common/Button';
import { useLanguage } from '../contexts/LanguageContext';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (feedback: string) => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [feedback, setFeedback] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setIsSubmitted(false);
      setFeedback('');
    }
  }, [isOpen]);
  
  if (!isOpen) {
    return null;
  }

  const handleSubmit = () => {
    if (feedback.trim()) {
      onSubmit(feedback);
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 2000); // Close modal after 2 seconds
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 transition-opacity duration-300" role="dialog" aria-modal="true" aria-labelledby="feedback-modal-title">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 sm:p-8 transform transition-all duration-300 scale-100">
        {isSubmitted ? (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <svg className="h-6 w-6 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 id="feedback-modal-title" className="text-2xl font-bold text-slate-800">{t('feedbackModal.submitted.title')}</h2>
            <p className="text-slate-600 mt-2">{t('feedbackModal.submitted.message')}</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-start">
              <h2 id="feedback-modal-title" className="text-2xl font-bold text-slate-800">{t('feedbackModal.title')}</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600" aria-label={t('feedbackModal.close')}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <p className="text-slate-600 mt-2 mb-6">{t('feedbackModal.subtitle')}</p>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={5}
              placeholder={t('feedbackModal.placeholder')}
              className="w-full p-3 mt-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
              aria-label="Feedback input"
            />
            <div className="flex justify-end space-x-4 mt-6">
              <Button onClick={onClose} variant="secondary">{t('feedbackModal.cancel')}</Button>
              <Button onClick={handleSubmit} disabled={!feedback.trim()}>{t('feedbackModal.submit')}</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FeedbackModal;
