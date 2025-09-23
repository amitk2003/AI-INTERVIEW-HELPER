import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Recorder from '../components/Recorder';

const Interview = ({ interviewId }) => {
  // interviewId can be passed as prop or from URL params
  const [interview, setInterview] = useState(null);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [responseSaved, setResponseSaved] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [transcribing, setTranscribing] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisDone, setAnalysisDone] = useState(false);

  useEffect(() => {
    const fetchInterview = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch interview by ID
        const res = await axios.post(`http://localhost:3000/api/interviews/${interviewId}`);
        setInterview(res.data);
      } catch (err) {
        setError('Failed to load interview');
      } finally {
        setLoading(false);
      }
    };
    fetchInterview();
  }, [interviewId]);

  if (loading) return <div>Loading interview...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!interview) return null;

  const questions = interview.questions || [];
  const total = questions.length;
  const question = questions[current];

  // Upload video and save response
  const handleSaveResponse = async (blob) => {
    setUploading(true);
    setError('');
    setResponseSaved(false);
    setTranscript('');
    try {
      // 1. Upload video
      const formData = new FormData();
      formData.append('video', blob, 'response.webm');
      const uploadRes = await axios.post('http://localhost:3000/api/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const videoPath = uploadRes.data.video_path;
      // 2. Save response
      await axios.post(`/api/interviews/${interview._id}/questions/${question.q_id}/response`, {
        candidate_id: window.candidateId || 'demo-candidate', // Replace with real candidate id
        video_path: videoPath,
      });
      setResponseSaved(true);
      // 3. Trigger transcription
      setTranscribing(true);
      const transcribeRes = await axios.post('/api/transcribe', { video_path: videoPath });
      setTranscript(transcribeRes.data.transcript || '');
    } catch (err) {
      setError('Failed to upload, save response, or transcribe');
    } finally {
      setUploading(false);
      setTranscribing(false);
    }
  };

  const handleNext = async () => {
    setResponseSaved(false);
    if (current < total - 1) {
      setCurrent(current + 1);
    } else {
      // Final submit: trigger analysis
      setAnalyzing(true);
      setAnalysisDone(false);
      setError('');
      try {
        await axios.post(`http://localhost:3000/api/interviews/${interview._id}/analyze`, {
          candidate_id: window.candidateId || 'demo-candidate',
        });
        setAnalysisDone(true);
      } catch (err) {
        setError('Failed to trigger analysis');
      } finally {
        setAnalyzing(false);
      }
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', padding: '2rem', border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Interview</h2>
      <div style={{ marginBottom: '1rem' }}>
        <strong>Introduction:</strong>
        <p>{interview.introduction}</p>
      </div>
      <div style={{ marginBottom: '2rem' }}>
        <strong>Question {current + 1} / {total}</strong>
        <div style={{ fontSize: '1.2rem', margin: '1rem 0' }}>{question?.text}</div>
        <Recorder onSave={handleSaveResponse} />
        {uploading && <div>Uploading response...</div>}
        {transcribing && <div>Transcribing...</div>}
        {responseSaved && <div style={{ color: 'green', marginTop: '1rem' }}>Response saved!</div>}
        {transcript && (
          <div style={{ marginTop: '1rem', background: '#f9f9f9', padding: '1rem', borderRadius: 6 }}>
            <strong>Transcript:</strong>
            <p>{transcript}</p>
          </div>
        )}
        <button
          onClick={handleNext}
          disabled={uploading || !responseSaved || analyzing}
          style={{ padding: '0.5rem 1.5rem', marginTop: '1rem' }}
        >
          {current < total - 1 ? 'Next' : analyzing ? 'Analyzing...' : 'Final Submit'}
        </button>
        {analysisDone && (
          <div style={{ color: 'green', marginTop: '1rem' }}>
            Analysis complete! Recruiter report is ready.
          </div>
        )}
      </div>
    </div>
  );
};

export default Interview;
