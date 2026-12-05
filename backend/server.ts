
import { GoogleGenAI } from '@google/genai';
import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import {
    generatePathway,
    generateExamPlan
} from './geminiService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, '../.env.local')
});

process.env.API_KEY = process.env.GEMINI_API_KEY;

if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
}

const app = express();
const PORT = Number(process.env.PORT) || 3001;

const distPath = path.resolve(__dirname, '../dist');

app.use(express.json({ limit: '1mb' }));

// Generate personalized learning pathway
app.post('/api/generate-pathway', async (req, res) => {
    try {
        const profile = req.body;

        if (!profile || typeof profile !== 'object') {
            return res.status(400).json({
                error: 'Invalid learner profile.'
            });
        }

        const result = await generatePathway(profile);
        return res.json(result);
    } catch (error) {
        console.error('Pathway generation error:', error);
        return res.status(500).json({
            error: 'Unable to generate learning pathway.'
        });
    }
});

// Generate competitive exam preparation plan
app.post('/api/generate-exam-plan', async (req, res) => {
    try {
        const { examName, profile } = req.body;

        if (!examName || typeof examName !== 'string' || !profile) {
            return res.status(400).json({
                error: 'Exam name and learner profile are required.'
            });
        }

        const result = await generateExamPlan(examName, profile);
        return res.json(result);
    } catch (error) {
        console.error('Exam plan generation error:', error);
        return res.status(500).json({
            error: 'Unable to generate exam preparation plan.'
        });
    }
});

// AI Career Counselor Chat
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message || typeof message !== 'string') {
            return res.status(400).json({
                error: 'A valid message is required.'
            });
        }

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const validHistory = Array.isArray(history)
            ? history
                .filter(
                    (item: any) =>
                        ['user', 'model'].includes(item.role) &&
                        typeof item.text === 'string'
                )
                .map((item: any) => ({
                    role: item.role,
                    parts: [{ text: item.text }]
                }))
            : [];

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                ...validHistory,
                {
                    role: 'user',
                    parts: [{ text: message }]
                }
            ],
            config: {
                systemInstruction:
                    'You are a friendly and helpful career counselor for NCVET, the National Council for Vocational Education and Training in India. Guide users through vocational training and career journeys. Be encouraging, provide clear information, and focus on vocational training, NSQF levels, and job opportunities in India. Keep your answers concise and easy to understand.'
            }
        });

        return res.json({
            reply: response.text || 'Sorry, I could not generate a response.'
        });
    } catch (error) {
        console.error('Chat API error:', error);
        return res.status(500).json({
            error: 'Unable to process your chat message.'
        });
    }
});

// Serve React production build
app.use(express.static(distPath));

// React frontend fallback
app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) {
        return next();
    }

    res.sendFile(path.join(distPath, 'index.html'), (error) => {
        if (error) next(error);
    });
});

app.listen(PORT, () => {
    console.log(`Skill Navigator AI running on port ${PORT}`);
});
