
import {
    LearnerProfile,
    TrainingPathway,
    ExamPlan
} from '../types';

const API_BASE_URL = '/api';

export const generatePathway = async (
    profile: LearnerProfile
): Promise<TrainingPathway> => {
    try {
        const response = await fetch(`${API_BASE_URL}/generate-pathway`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(profile)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to generate pathway.');
        }

        return await response.json() as TrainingPathway;

    } catch (error) {
        console.error('Pathway generation error:', error);
        throw error;
    }
};

export const generateExamPlan = async (
    examName: string,
    profile: LearnerProfile
): Promise<ExamPlan> => {
    try {
        const response = await fetch(`${API_BASE_URL}/generate-exam-plan`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ examName, profile })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to generate exam plan.');
        }

        return await response.json() as ExamPlan;

    } catch (error) {
        console.error('Exam plan generation error:', error);
        throw error;
    }
};
