import React from 'react';
import { LearnerProfile } from '../../types';
import { ACADEMIC_BACKGROUNDS, COMMON_SKILLS } from '../../constants';
import Select from '../common/Select';
import Button from '../common/Button';
import { useLanguage } from '../../contexts/LanguageContext';

interface Step1Props {
  data: LearnerProfile;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  nextStep: () => void;
}

const Step1: React.FC<Step1Props> = ({ data, handleChange, nextStep }) => {
  const { t } = useLanguage();
  
  return (
    <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="mt-8 space-y-6">
      <Select 
        label={t('form.step1.academicBackground.label')}
        name="academicBackground"
        value={data.academicBackground}
        onChange={handleChange}
        options={ACADEMIC_BACKGROUNDS.map(bg => t(`constants.academic_backgrounds.${bg}`))}
      />

      <div>
        <label className="block text-slate-700 font-semibold mb-2">
          {t('form.step1.priorSkills.label')}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-4 border border-slate-300 rounded-lg max-h-48 overflow-y-auto">
          {COMMON_SKILLS.map(skill => (
            <label key={skill} className="group flex items-center space-x-2 p-2 rounded-md hover:bg-indigo-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                name="priorSkills"
                value={skill}
                checked={data.priorSkills.includes(skill)}
                onChange={handleChange}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-slate-700 text-sm group-hover:text-indigo-600 font-medium">{t(`constants.common_skills.${skill}`)}</span>
            </label>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-1">{t('form.step1.priorSkills.helper')}</p>
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={nextStep}>{t('common.next')}</Button>
      </div>
    </form>
  );
};

export default Step1;