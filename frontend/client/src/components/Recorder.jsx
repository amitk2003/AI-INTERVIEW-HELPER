import React, { useRef, useState } from 'react';

const MAX_DURATION = 180; // 3 minutes in seconds

const Recorder = ({ onSave }) => {
  const [recording, setRecording] = useState(false);
  const [mediaStream, setMediaStream] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [videoURL, setVideoURL] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [timer, setTimer] = useState(null);
  const [error, setError] = useState('');
  const [consent, setConsent] = useState(false);
  const [showModal, setShowModal] = useState(true);
  const videoRef = useRef(null);

  // Start recording
  const startRecording = async () => {
    setError('');
    setElapsed(0);
    setChunks([]);
    setVideoURL('');
    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      } catch (e) {
        // Fallback to audio-only
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setError('No camera detected, recording audio only.');
      }
      setMediaStream(stream);
      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) setChunks(prev => [...prev, e.data]);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType });
        setVideoURL(URL.createObjectURL(blob));
        if (onSave) onSave(blob);
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start();
      setRecording(true);
      // Timer for countdown
      const interval = setInterval(() => {
        setElapsed(prev => {
          if (prev + 1 >= MAX_DURATION) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
      setTimer(interval);
    } catch (err) {
      setError('Could not start recording: ' + err.message);
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    setRecording(false);
    if (timer) clearInterval(timer);
    setTimer(null);
  };

  // Re-record
  const rerecord = () => {
    setChunks([]);
    setVideoURL('');
    setElapsed(0);
    setError('');
  };

  return (
    <div style={{ margin: '1rem 0' }}>
      {showModal && (
        <div role="dialog" aria-modal="true" aria-labelledby="consent-title" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: 8, maxWidth: 400, width: '100%' }}>
            <h2 id="consent-title">Consent Required</h2>
            <p>Please read and consent before recording your response.</p>
            <label htmlFor="consent-checkbox">
              <input
                id="consent-checkbox"
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                aria-checked={consent}
                aria-label="I consent to recording and data usage"
              />{' '}
              I consent to recording and data usage for interview evaluation.
            </label>
            <button
              onClick={() => setShowModal(false)}
              disabled={!consent}
              style={{ marginTop: '1rem', padding: '0.5rem 1.5rem' }}
              aria-disabled={!consent}
              aria-label="Continue to recording"
            >
              Continue
            </button>
          </div>
        </div>
      )}
      <div>
        {!recording && !videoURL && !showModal && (
          <button
            onClick={startRecording}
            style={{ padding: '0.5rem 1.5rem' }}
            aria-label="Start Recording"
            disabled={showModal}
          >
            Start Recording
          </button>
        )}
        {recording && (
          <button
            onClick={stopRecording}
            style={{ padding: '0.5rem 1.5rem', background: '#e74c3c', color: '#fff' }}
            aria-label="Stop Recording"
          >
            Stop
          </button>
        )}
        {videoURL && (
          <>
            <video
              ref={videoRef}
              src={videoURL}
              controls
              style={{ width: '100%', marginTop: '1rem' }}
              aria-label="Preview Recorded Response"
            />
            <div style={{ marginTop: '1rem' }}>
              <button
                onClick={rerecord}
                style={{ padding: '0.5rem 1.5rem' }}
                aria-label="Re-record Response"
              >
                Re-record
              </button>
              <a
                href={videoURL}
                download="response.webm"
                style={{ marginLeft: '1rem' }}
                aria-label="Download Recorded Response"
              >
                Download
              </a>
            </div>
          </>
        )}
      </div>
      {recording && (
        <div style={{ marginTop: '1rem', fontWeight: 'bold' }}>
          Recording... {Math.floor(elapsed / 60)}:{('0' + (elapsed % 60)).slice(-2)} / 3:00
        </div>
      )}
      {error && <div style={{ color: 'red', marginTop: '1rem' }}>{error}</div>}
    </div>
  );
};

export default Recorder;
