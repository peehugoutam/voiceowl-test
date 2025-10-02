export const downloadAudio = async (url: string): Promise<Buffer> => {
  try {
    // Mock download
    console.log(`Mock downloading audio from: ${url}`);
    return Buffer.from('dummy audio data');
  } catch (err) {
    console.log('---errror', err);
    throw new Error('Failed to download audio.');
  }
};
