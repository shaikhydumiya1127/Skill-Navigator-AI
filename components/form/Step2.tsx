import React from 'react';
import { LearnerProfile } from '../../types';
import { LEARNING_PACE_OPTIONS, CAREER_ASPIRATIONS } from '../../constants';
import Select from '../common/Select';
import Input from '../common/Input';
import Button from '../common/Button';
import { useLanguage } from '../../contexts/LanguageContext';
import { languageOptions } from '../../translations';

interface Step2Props {
  data: LearnerProfile;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  prevStep: () => void;
  submit: () => void;
}

const Step2: React.FC<Step2Props> = ({ data, handleChange, prevStep, submit }) => {
  const { t } = useLanguage();
  const isFormValid = data.careerAspiration.trim() !== '';

  return (
    <form onSubmit={(e) => { e.preventDefault(); if(isFormValid) submit(); }} className="mt-8 space-y-4">
      <Input
        label={t('form.step2.careerAspiration.label')}
        name="careerAspiration"
        value={data.careerAspiration}
        onChange={handleChange}
        placeholder={t('form.step2.careerAspiration.placeholder')}
        required={true}
        datalistId="career-aspirations-list"
        datalistOptions={CAREER_ASPIRATIONS.map(aspiration => t(`constants.career_aspirations.${aspiration}`))}
      />
      <Input
        label={t('form.step2.preferredLocation.label')}
        name="preferredLocation"
        value={data.preferredLocation}
        onChange={handleChange}
        placeholder={t('form.step2.preferredLocation.placeholder')}
        required={false}
      />
      <Select 
        label={t('form.step2.learningPace.label')}
        name="learningPace"
        value={data.learningPace}
        onChange={handleChange}
        options={LEARNING_PACE_OPTIONS.map(pace => t(`constants.learning_pace_options.${pace}`))}
      />
       <Select 
        label={t('form.step2.preferredLanguage.label')}
        name="preferredLanguage"
        value={data.preferredLanguage}
        onChange={handleChange}
        options={languageOptions}
      />

      <div className="flex justify-between pt-4">
        <Button onClick={prevStep} variant="secondary">{t('common.back')}</Button>
        <Button type="submit" disabled={!isFormValid}>{t('form.step2.generatePathway')}</Button>
      </div>
    </form>
  );
};

export default Step2;
