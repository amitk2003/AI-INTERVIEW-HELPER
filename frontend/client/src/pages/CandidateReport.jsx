import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CandidateReport = ({ candidateId }) => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch full report for candidate
        const res = await axios.get(`http://localhost:3000/api/candidates/${candidateId}/report`);
        setReport(res.data);
      } catch (err) {
        setError('Failed to fetch candidate report');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [candidateId]);

  const handleDownload = () => {
    if (!report) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(report, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `candidate_report_${candidateId}.json`;
    a.click();
  };

  if (loading) return <div>Loading candidate report...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!report) return null;

  const { interview, responses, evaluation } = report;

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '2rem', border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Candidate Report</h2>
      <button onClick={handleDownload} style={{ marginBottom: '1rem' }}>Download Full Report (JSON)</button>
      <h3>Interview Introduction</h3>
      <p>{interview?.introduction}</p>
      <h3>Questions & Responses</h3>
      <ol>
        {responses?.map(resp => (
          <li key={resp._id} style={{ marginBottom: '2rem' }}>
            <div><strong>Q:</strong> {resp.question_text}</div>
            <div>
              <video src={resp.video_path} controls style={{ width: '100%', maxWidth: 400, margin: '1rem 0' }} />
            </div>
            <div><strong>Transcript:</strong> <pre style={{ background: '#f9f9f9', padding: '0.5rem', borderRadius: 6 }}>{resp.transcript}</pre></div>
            <div><strong>Summary:</strong> {resp.summary}</div>
            <div><strong>Scores:</strong> {resp.scores ? JSON.stringify(resp.scores) : 'N/A'}</div>
          </li>
        ))}
      </ol>
      <h3>LLM Evaluation</h3>
      <div><strong>Overall Summary:</strong> {evaluation?.overall_summary}</div>
      <div><strong>Skill Evaluation:</strong>
        <pre style={{ background: '#f9f9f9', padding: '0.5rem', borderRadius: 6 }}>{JSON.stringify(evaluation?.skill_evaluation, null, 2)}</pre>
      </div>
    </div>
  );
};

export default CandidateReport;
