/* eslint-disable @typescript-eslint/no-explicit-any */
import request from 'supertest';
import express from 'express';
import bodyParser from 'body-parser';
import router from '../../src/routes/transcription.routes';
import * as service from '../../src/services/transcription.service';

const app = express();
app.use(bodyParser.json());
app.use('/api', router);

describe('GET /api/transcriptions', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('should return list of transcriptions', async () => {
    const mockData = [
      {
        _id: '1',
        audioUrl: 'https://example.com/audio1.mp3',
        transcription: 'Text 1',
        source: 'mock',
        createdAt: new Date(),
      },
    ];

    jest
      .spyOn(service, 'getRecentTranscriptions')
      .mockResolvedValue(mockData as any); // 👈 fix TypeScript error here

    const res = await request(app).get('/api/transcriptions');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
    expect(res.body[0].transcription).toBe('Text 1');
  });

  it('should return 500 if fetching fails', async () => {
    jest
      .spyOn(service, 'getRecentTranscriptions')
      .mockRejectedValue(new Error('DB fail'));

    const res = await request(app).get('/api/transcriptions');

    expect(res.status).toBe(500);
    expect(res.body.error).toBe('Failed to fetch transcriptions');
  });
});
