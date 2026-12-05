
import React, { useState } from 'react';
import { LearnerProfile, TrainingPathway } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import MarketInsightsDisplay from './MarketInsightsDisplay';
import PathwayGraph from './PathwayGraph';
import { savePublicPathway } from '../services/pathwayService';
import CareerGuidanceDisplay from './CareerGuidanceDisplay';
import FeedbackModal from './FeedbackModal';
import { useLanguage } from '../contexts/LanguageContext';

interface PathwayDisplayProps {
  pathway: TrainingPathway;
  learnerProfile: LearnerProfile;
  isPublicView: boolean;
  onStartExamPrep?: () => void;
  onSave?: () => void;
  isSaved?: boolean;
  onBackToForm?: () => void;
}

// FIX: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
const stageIcons: { [key: string]: React.ReactElement } = {
  'Foundational Courses': <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m-9-5.747h18" /></svg>,
  'Core Skills': <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  'Specialization': <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
  'Certifications': <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>,
  'On-the-Job Training': <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
};

const isValidYouTubeUrl = (url: string | undefined): boolean => {
    if (!url) return false;
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        return (hostname === 'www.youtube.com' || hostname === 'youtube.com' || hostname === 'youtu.be');
    } catch (error) {
        return false;
    }
};


const PathwayDisplay: React.FC<PathwayDisplayProps> = ({ pathway, learnerProfile, isPublicView, onStartExamPrep, onSave, isSaved, onBackToForm }) => {
  const { t } = useLanguage();
  const [shareText, setShareText] = useState(t('pathwayDisplay.share'));
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const handleShare = async () => {
    try {
        const pathwayId = await savePublicPathway(pathway);
        const shareUrl = `${window.location.origin}${window.location.pathname}?pathway=${pathwayId}`;
        await navigator.clipboard.writeText(shareUrl);
        setShareText(t('pathwayDisplay.linkCopied'));
        setTimeout(() => setShareText(t('pathwayDisplay.share')), 3000);
    } catch (error) {
        console.error('Failed to share pathway:', error);
        setShareText(t('pathwayDisplay.shareFailed'));
        setTimeout(() => setShareText(t('pathwayDisplay.share')), 3000);
    }
  };

  const handleFeedbackSubmit = (feedback: string) => {
    console.log('--- User Feedback Received ---');
    console.log('Pathway ID:', pathway.id);
    console.log('Feedback:', feedback);
    // In a real application, this would be an API call to a logging service.
  };
  
  return (
    <div className="w-full max-w-6xl animate-fade-in mx-auto print-container pt-8">
      <Card className="mb-8 bg-indigo-50 border-l-4 border-indigo-500">
        <h1 className="text-3xl font-bold text-slate-800">{pathway.pathwayTitle}</h1>
        <p className="mt-2 text-slate-600">{pathway.summary}</p>
      </Card>
      
      <PathwayGraph steps={pathway.steps} icons={stageIcons} />

      <MarketInsightsDisplay insights={pathway.marketInsights} />

      {pathway.careerGuidance && <CareerGuidanceDisplay guidance={pathway.careerGuidance} />}
      
      <h2 className="text-2xl font-bold text-slate-800 mb-6 mt-10">{t('pathwayDisplay.timelineTitle')}</h2>
      <div className="relative wrap overflow-hidden p-2 md:p-10 h-full timeline-container-print-vertical">
         <div className="absolute h-full border-2 border-indigo-200" style={{left: '50%'}}></div>
         {pathway.steps.map((step, index) => {
             const hasSuggestedVideo = isValidYouTubeUrl(step.suggestedVideo);
             const videoSearchQuery = encodeURIComponent(`${step.title} tutorial for ${learnerProfile.careerAspiration} NSQF ${step.nsqfLevel} in ${learnerProfile.preferredLanguage}`);
             const searchUrl = `https://www.youtube.com/results?search_query=${videoSearchQuery}`;
             const videoUrl = hasSuggestedVideo ? step.suggestedVideo! : searchUrl;

             return (
             <div key={index} className={`mb-8 flex justify-between items-center w-full timeline-item ${index % 2 === 0 ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
                 <div className="order-1 w-5\/12"></div>
                 <div className="z-20 flex items-center order-1 bg-indigo-600 shadow-xl w-12 h-12 rounded-full">
                    <div className="h-full w-full rounded-full flex items-center justify-center text-white">
                        {stageIcons[step.stage]}
                    </div>
                 </div>
                 <div className="order-1 bg-white rounded-lg shadow-xl w-5/12 px-6 py-4">
                    <p className="font-semibold text-indigo-600 text-sm">{step.stage}</p>
                    <h3 className="mb-3 font-bold text-slate-800 text-xl">{step.title}</h3>
                    <p className="text-sm leading-snug tracking-wide text-slate-600 mb-4">{step.description}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-700 mb-4">
                        <div className="flex items-center"><strong>{t('pathwayDisplay.duration')}</strong><span className="ml-1">{step.duration}</span></div>
                        <div className="flex items-center"><strong>{t('pathwayDisplay.nsqfLevel')}</strong><span className="ml-1">{step.nsqfLevel}</span></div>
                    </div>
                    
                    <div className="mt-4 no-print">
                      <a
                          href={videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-200 transition-colors duration-300"
                          aria-label={`Watch tutorial for ${step.title}`}
                      >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                          </svg>
                          <span>
                              {hasSuggestedVideo ? t('pathwayDisplay.watchSuggested') : t('pathwayDisplay.findTutorials')}
                          </span>
                      </a>
                      {!hasSuggestedVideo && (
                          <p className="text-xs text-slate-500 mt-2">
                              {t('pathwayDisplay.searchPrepared')}
                          </p>
                      )}
                    </div>

                 </div>
             </div>
         )})}
      </div>
      
      <div className="text-center mt-10 space-y-4 sm:space-y-0 sm:space-x-4 no-print">
        {isPublicView ? (
            <Button onClick={() => window.history.back()} variant="secondary">{t('common.back')}</Button>
        ) : (
            <>
                <Button onClick={onBackToForm} variant="secondary">{t('pathwayDisplay.backToForm')}</Button>
                {onSave && !isSaved && <Button onClick={onSave} variant="primary">{t('pathwayDisplay.savePathway')}</Button>}
                <Button onClick={handleShare} variant="primary">{shareText}</Button>
                {onStartExamPrep && <Button onClick={onStartExamPrep} variant="primary">{t('pathwayDisplay.prepareForExams')}</Button>}
                <Button onClick={() => setIsFeedbackModalOpen(true)} variant="secondary">{t('pathwayDisplay.provideFeedback')}</Button>
                <Button onClick={() => window.print()} variant="secondary">{t('pathwayDisplay.downloadPathway')}</Button>
            </>
        )}
      </div>

      {!isPublicView && (
        <FeedbackModal
          isOpen={isFeedbackModalOpen}
          onClose={() => setIsFeedbackModalOpen(false)}
          onSubmit={handleFeedbackSubmit}
        />
      )}
    </div>
  );
};

export default PathwayDisplay;