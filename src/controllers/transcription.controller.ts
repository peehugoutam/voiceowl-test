import { Request, Response } from 'express';
import {
  createMockTranscription,
  createAzureTranscription,
  getRecentTranscriptions,
} from '../services/transcription.service';
import { AzureTranscriptionRequest } from '../types/transcription';

export const postTranscription = async (req: Request, res: Response) => {
  try {
    const { audioUrl } = req.body;
    const record = await createMockTranscription(audioUrl);
    res.status(201).json({ id: record._id });
  } catch (err) {
    console.error('postTranscription error:', err);
    res.status(500).json({ error: 'Failed to create transcription' });
  }
};

export const postAzureTranscription = async (req: Request, res: Response) => {
  try {
    const { audioUrl, language }: AzureTranscriptionRequest = req.body;

    if (!audioUrl) {
      return res.status(400).json({ error: 'audioUrl is required' });
    }

    const record = await createAzureTranscription(
      audioUrl,
      language || 'en-US',
    );
    res.status(201).json({ id: record._id });
  } catch (err) {
    console.error('Azure transcription error:', err);
    res.status(500).json({ error: 'Azure transcription failed' });
  }
};

export const getTranscriptions = async (_req: Request, res: Response) => {
  try {
    const results = await getRecentTranscriptions();
    res.json(results);
  } catch (err) {
    console.error('getTranscriptions error:', err);
    res.status(500).json({ error: 'Failed to fetch transcriptions' });
  }
};
