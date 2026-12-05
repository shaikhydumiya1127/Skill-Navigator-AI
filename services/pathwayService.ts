
import { TrainingPathway } from '../types';

const PUBLIC_DB_KEY = 'skillNavigatorPublicPathways';

const getPublicPathways = (): { [id: string]: TrainingPathway } => {
    const data = localStorage.getItem(PUBLIC_DB_KEY);
    if (!data) {
        return {};
    }
    try {
        const parsedData = JSON.parse(data);
        // Ensure the parsed data is a non-null object before returning
        if (typeof parsedData === 'object' && parsedData !== null) {
            return parsedData;
        }
        // If data is not an object (e.g., "null", "true"), treat as invalid
        throw new Error("Stored public pathways is not a valid object.");
    } catch (e) {
        console.error("Could not parse public pathways from localStorage, clearing invalid data.", e);
        // Clear the corrupted data to prevent future errors
        localStorage.removeItem(PUBLIC_DB_KEY);
        return {};
    }
};

const savePublicPathways = (pathways: { [id: string]: TrainingPathway }) => {
    localStorage.setItem(PUBLIC_DB_KEY, JSON.stringify(pathways));
};

export const savePublicPathway = async (pathway: TrainingPathway): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 200)); // Simulate async
    const pathways = getPublicPathways();
    pathways[pathway.id] = pathway;
    savePublicPathways(pathways);
    return pathway.id;
};

export const getPublicPathway = async (id: string): Promise<TrainingPathway | null> => {
    await new Promise(resolve => setTimeout(resolve, 200)); // Simulate async
    const pathways = getPublicPathways();
    return pathways[id] || null;
};
