import { Transcription } from '../models/transcription.model';
import { downloadAudio } from '../utils/downloader';
import { transcribeWithAzure } from '../utils/azure';

export const createMockTranscription = async (audioUrl: string) => {
  // const audio = await downloadAudio(audioUrl);
  const transcription = 'transcribed text';
  const record = await Transcription.create({ audioUrl, transcription });
  return record;
};

export const createAzureTranscription = async (
  audioUrl: string,
  language = 'en-US',
) => {
  const audioBuffer = await downloadAudio(audioUrl);

  const transcription = await transcribeWithAzure({
    audioBuffer,
    language,
  });

  const record = await Transcription.create({
    audioUrl,
    transcription,
    source: 'azure',
  });

  return record;
};

export const getRecentTranscriptions = async () => {
  const date = new Date();
  date.setDate(date.getDate() - 30);
  return Transcription.find({ createdAt: { $gte: date } }).sort({
    createdAt: -1,
  });
};
