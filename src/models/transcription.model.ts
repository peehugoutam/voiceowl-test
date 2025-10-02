import mongoose, { Document, Schema } from 'mongoose';

//  Define the TypeScript interface
export interface ITranscription extends Document {
  audioUrl: string;
  transcription: string;
  source: 'mock' | 'azure';
  createdAt: Date;
}

// Define the schema
const TranscriptionSchema: Schema<ITranscription> = new mongoose.Schema({
  audioUrl: { type: String, required: true },
  transcription: { type: String, required: true },
  source: { type: String, default: 'mock' },
  createdAt: { type: Date, default: Date.now },
});

// Export the model
export const Transcription = mongoose.model<ITranscription>(
  'Transcription',
  TranscriptionSchema,
);
