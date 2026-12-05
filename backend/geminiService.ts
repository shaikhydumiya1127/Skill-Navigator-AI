import { GoogleGenAI, Type } from "@google/genai";
import { LearnerProfile, TrainingPathway, ExamPlan } from '../types';
import { languageOptions } from "../translations";

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    pathwayTitle: {
      type: Type.STRING,
      description: 'A concise and inspiring title for the learning pathway. e.g., "Personalized Pathway to become a Certified EV Technician".'
    },
    summary: {
      type: Type.STRING,
      description: 'A brief, encouraging summary of the entire pathway, explaining why it is suitable for the learner.'
    },
    steps: {
      type: Type.ARRAY,
      description: 'An array of sequential steps in the training pathway.',
      items: {
        type: Type.OBJECT,
        properties: {
          stage: {
            type: Type.STRING,
            description: 'The stage of the learning journey. Must be one of: "Foundational Courses", "Core Skills", "Specialization", "Certifications", "On-the-Job Training".',
            enum: ['Foundational Courses', 'Core Skills', 'Specialization', 'Certifications', 'On-the-Job Training']
          },
          title: {
            type: Type.STRING,
            description: 'The specific name of the course, skill, or training program.'
          },
          description: {
            type: Type.STRING,
            description: 'A brief description of what the learner will achieve or learn in this step.'
          },
          duration: {
            type: Type.STRING,
            description: 'The estimated duration to complete this step, e.g., "4 weeks", "60 hours".'
          },
          nsqfLevel: {
            type: Type.STRING,
            description: 'The corresponding National Skills Qualifications Framework (NSQF) level for this step, e.g., "Level 4".'
          },
          provider: {
            type: Type.STRING,
            description: 'An example of a well-known provider for this course or certification (optional). e.g., "NSDC Skill India", "Coursera", "Local ITI".'
          },
          suggestedVideo: {
            type: Type.STRING,
            description: 'A valid, public URL to an excellent, highly-rated, and beginner-friendly YouTube tutorial (e.g., https://www.youtube.com/watch?v=...). This video should be a great starting point. The AI must prioritize finding a video in the user\'s preferred language if a quality one exists. This field is highly recommended.'
          }
        },
        required: ['stage', 'title', 'description', 'duration', 'nsqfLevel']
      }
    },
    marketInsights: {
      type: Type.OBJECT,
      description: 'Labor market intelligence related to the career aspiration in India.',
      properties: {
        jobDemand: {
          type: Type.STRING,
          description: 'A brief assessment of the job demand for this role in India (e.g., "High and growing").'
        },
        salaryRange: {
          type: Type.STRING,
          description: 'Estimated entry-level annual salary range in India for this role (in INR, e.g., "₹3,00,000 - ₹5,50,000 per annum").'
        },
        topHiringCompanies: {
          type: Type.ARRAY,
          description: 'A list of 3-5 top companies hiring for this role in India.',
          items: {
            type: Type.STRING
          }
        },
        keySkillsInDemand: {
          type: Type.ARRAY,
          description: 'A list of 3-5 key skills employers are looking for, relevant to the pathway.',
          items: {
            type: Type.STRING
          }
        }
      },
      required: ['jobDemand', 'salaryRange', 'topHiringCompanies', 'keySkillsInDemand']
    },
    careerGuidance: {
      type: Type.OBJECT,
      description: "Actionable guidance for job acquisition. This is an optional field; generate it if confident.",
      properties: {
        companyAnalyses: {
          type: Type.ARRAY,
          description: "An analysis of each company from the 'topHiringCompanies' list.",
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "The company's name." },
              sector: { type: Type.STRING, description: "The primary industry/sector the company operates in (e.g., 'Automotive', 'IT Services', 'Renewable Energy')." }
            },
            required: ["name", "sector"]
          }
        },
        recommendedCompany: {
          type: Type.OBJECT,
          description: "A recommendation for the single best company for the learner to target from the list, along with a strategy.",
          properties: {
            name: { type: Type.STRING, description: "Name of the recommended company." },
            rationale: { type: Type.STRING, description: "A concise, personalized reason why this company is a great fit for the learner's profile and goals." },
            jobStrategy: {
              type: Type.OBJECT,
              description: "A detailed roadmap for getting a job at the recommended company.",
              properties: {
                skillsToHighlight: {
                  type: Type.ARRAY,
                  description: "List of 2-3 key skills from the pathway that the learner should emphasize on their resume and in interviews for this company.",
                  items: { type: Type.STRING }
                },
                interviewPrep: {
                  type: Type.ARRAY,
                  description: "List of 2-3 specific topics or types of questions the learner should prepare for, relevant to the company's focus.",
                  items: { type: Type.STRING }
                },
                networkingTips: {
                  type: Type.ARRAY,
                  description: "List of 2-3 actionable tips for networking, like engaging with the company on LinkedIn or attending specific industry events.",
                  items: { type: Type.STRING }
                }
              },
              required: ["skillsToHighlight", "interviewPrep", "networkingTips"]
            }
          },
          required: ["name", "rationale", "jobStrategy"]
        }
      },
      required: ["companyAnalyses", "recommendedCompany"]
    }
  },
  required: ['pathwayTitle', 'summary', 'steps', 'marketInsights']
};

const examPlanSchema = {
    type: Type.OBJECT,
    properties: {
        examName: { type: Type.STRING },
        studyPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING, description: "Main subject or topic to cover." },
                    details: { type: Type.STRING, description: "Specific sub-topics or concepts to study within the main topic." },
                    duration: { type: Type.STRING, description: "Suggested time to spend on this topic, e.g., '1 week'." }
                },
                required: ['topic', 'details', 'duration']
            }
        },
        studyMaterials: {
            type: Type.OBJECT,
            properties: {
                books: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of 2-3 highly recommended books with authors." },
                onlineCourses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of 2-3 recommended online courses or platforms." }
            },
            required: ['books', 'onlineCourses']
        },
        practiceQuestions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING },
                    answer: { type: Type.STRING, description: "A detailed answer or explanation." }
                },
                required: ['question', 'answer']
            }
        }
    },
    required: ['examName', 'studyPlan', 'studyMaterials', 'practiceQuestions']
};


export const generatePathway = async (profile: LearnerProfile): Promise<TrainingPathway> => {
  const langFullName = languageOptions.find(opt => opt.value === profile.preferredLanguage)?.label || 'English';
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Analyze the following learner's profile and generate a personalized, adaptive vocational training pathway.
    The pathway must be aligned with the Indian National Skills Qualifications Framework (NSQF) and current industry demands.
    The entire JSON output, including all descriptions, titles, and summaries, must be in the specified preferred language.

    Learner Profile:
    - Academic Background: ${profile.academicBackground}
    - Prior Skills/Experience: ${profile.priorSkills.length > 0 ? profile.priorSkills.join(', ') : 'None specified'}
    - Career Aspiration: ${profile.careerAspiration}
    - Preferred Work Location: ${profile.preferredLocation || 'Anywhere in India'}
    - Preferred Learning Pace: ${profile.learningPace}
    - Preferred Language for Response: ${langFullName}

    Instructions:
    1. Create a logical sequence of 3 to 5 steps, starting from foundational knowledge and progressing to specialized skills and practical experience.
    2. Ensure each step has a clear title, a practical description, an estimated duration, and a relevant NSQF level.
    3. The recommendations should be realistic and tailored to the learner's profile. For example, a learner with a 'Below 10th' background should start with foundational, lower-level NSQF courses.
    4. CRITICAL: For each step, it is vital to include a 'suggestedVideo' field. Search for a valid, public URL to a high-quality, beginner-friendly YouTube tutorial from a reputable educational channel that directly relates to the step's title. This is a key feature for the learner. Prioritize videos in the learner's specified language (${langFullName}) if a suitable one exists. If a perfect video isn't found, find the closest relevant one. Do not leave this field blank if possible.
    5. Make the pathway encouraging and motivational.
    6. The 'stage' for each step must be one of the predefined enums.
    7. Provide realistic labor market insights for the target career based on the Indian job market. Include job demand trends, entry-level salary expectations (in INR), top hiring companies, and key skills currently in demand.
    8. **NEW**: If possible, generate a 'careerGuidance' section. This is an optional but highly valuable part of the response.
        a. In 'companyAnalyses', for each company listed in 'topHiringCompanies', identify its primary sector.
        b. In 'recommendedCompany', select the single best company from the list for the learner to target. Provide a personalized 'rationale' for this choice.
        c. Create a detailed and actionable 'jobStrategy' roadmap with specific advice for 'skillsToHighlight', 'interviewPrep', and 'networkingTips' tailored to that company. This roadmap is crucial for helping the user land a job.
    9. VERY IMPORTANT: The entire JSON response must be in the language specified in 'Preferred Language for Response'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    const jsonText = response.text.trim();
    const pathwayData: TrainingPathway = JSON.parse(jsonText);
    
    // Basic validation to ensure the response is not empty
    if (!pathwayData || !pathwayData.steps || pathwayData.steps.length === 0 || !pathwayData.marketInsights) {
      throw new Error("Received an empty or invalid pathway from the AI.");
    }

    return pathwayData;
  } catch (error) {
    console.error("Error generating pathway from Gemini API:", error);
    throw new Error("Failed to communicate with the AI service.");
  }
};

export const generateExamPlan = async (examName: string, profile: LearnerProfile): Promise<ExamPlan> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `
    Create a detailed and actionable study plan for a learner preparing for the specified competitive exam in India.
    Tailor the plan based on the learner's background.

    Learner Profile:
    - Academic Background: ${profile.academicBackground}
    - Career Aspiration: ${profile.careerAspiration}
    - Prior Skills: ${profile.priorSkills.join(', ') || 'None'}

    Exam to Prepare For: ${examName}

    Instructions:
    1.  **Exam Name**: Confirm the name of the exam.
    2.  **Study Plan**: Create a structured study plan with 3-5 high-level topics. For each topic, provide specific details and a suggested duration.
    3.  **Study Materials**: Recommend 2-3 essential books (with authors) and 2-3 high-quality online courses or platforms (like NPTEL, Coursera, Unacademy, etc.).
    4.  **Practice Questions**: Provide 3 sample practice questions relevant to the exam's difficulty. Each question must have a detailed answer or explanation.
    5.  The entire response must be in JSON format.
  `;
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: examPlanSchema,
            temperature: 0.5,
        }
    });

    const jsonText = response.text.trim();
    const examPlanData: ExamPlan = JSON.parse(jsonText);

    if (!examPlanData || !examPlanData.studyPlan || examPlanData.studyPlan.length === 0) {
        throw new Error("Received an empty or invalid exam plan from the AI.");
    }

    return examPlanData;
  } catch (error) {
    console.error("Error generating exam plan from Gemini API:", error);
    throw new Error("Failed to create exam preparation plan.");
  }
};
