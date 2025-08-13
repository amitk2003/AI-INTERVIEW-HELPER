// STT adapter stub for MVP
export async function transcribe(filePath) {
  // Return a mocked transcript and confidence
  return {
    transcript: `This is a mocked transcript for file: ${filePath}`,
    confidence: 0.95,
    segments: [
      { start: 0, end: 10, text: 'This is a mocked transcript.' }
    ]
  };
}
