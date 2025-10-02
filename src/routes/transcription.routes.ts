import { Router } from 'express';
import {
  postTranscription,
  postAzureTranscription,
  getTranscriptions,
} from '../controllers/transcription.controller';

const router = Router();

router.post('/transcription', postTranscription);
router.post('/azure-transcription', postAzureTranscription);
router.get('/transcriptions', getTranscriptions);

export default router;
