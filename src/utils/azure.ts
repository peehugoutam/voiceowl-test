import * as sdk from 'microsoft-cognitiveservices-speech-sdk';

const AZURE_KEY = process.env.AZURE_SPEECH_KEY;
const AZURE_REGION = process.env.AZURE_REGION;

type TranscribeOptions = {
  audioBuffer: Buffer;
  language?: string;
  maxRetries?: number;
};

export const transcribeWithAzure = async ({
  audioBuffer,
  language = 'en-US',
  maxRetries = 3,
}: TranscribeOptions): Promise<string> => {
  if (!AZURE_KEY || !AZURE_REGION) {
    console.warn('Azure credentials not found. Using mock transcription.');
    return 'transcribed by Azure (mock)';
  }

  const speechConfig = sdk.SpeechConfig.fromSubscription(
    AZURE_KEY,
    AZURE_REGION,
  );
  speechConfig.speechRecognitionLanguage = language;

  const audioConfig = sdk.AudioConfig.fromWavFileInput(audioBuffer);

  return new Promise((resolve, reject) => {
    const recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);

    let attempt = 0;
    const retry = () => {
      attempt++;
      recognizer.recognizeOnceAsync(
        (result) => {
          if (result.reason === sdk.ResultReason.RecognizedSpeech) {
            resolve(result.text);
          } else if (attempt < maxRetries) {
            const delay = Math.pow(2, attempt) * 100; // exponential backoff
            console.warn(`Retrying Azure transcription in ${delay}ms...`);
            setTimeout(retry, delay);
          } else {
            reject(new Error('Azure transcription failed after retries.'));
          }
        },
        (err) => {
          if (attempt < maxRetries) {
            const delay = Math.pow(2, attempt) * 100;
            console.warn(
              `Retrying Azure after error: ${err}. Waiting ${delay}ms`,
            );
            setTimeout(retry, delay);
          } else {
            reject(err);
          }
        },
      );
    };

    retry();
  });
};
