import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RecruiterList = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCandidates = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('http://localhost:3000/api/candidates');
        setCandidates(res.data);
      } catch (err) {
        setError('Failed to fetch candidates');
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, []);

  if (loading) return <div>Loading candidates...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: 700, margin: '2rem auto', padding: '2rem', border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Candidates List</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Name</th>
            <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Email</th>
            <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Interview</th>
            <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Score</th>
            <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left', padding: '0.5rem' }}>Detail</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map(cand => (
            <tr key={cand._id}>
              <td style={{ padding: '0.5rem' }}>{cand.name}</td>
              <td style={{ padding: '0.5rem' }}>{cand.email}</td>
              <td style={{ padding: '0.5rem' }}>{cand.interview_id}</td>
              <td style={{ padding: '0.5rem' }}>
                {/* Replace with actual score badge if available */}
                <span style={{ background: '#e0e0e0', borderRadius: 12, padding: '0.2rem 0.7rem' }}>N/A</span>
              </td>
              <td style={{ padding: '0.5rem' }}>
                <a href={`/recruiter/candidate/${cand._id}`}>View</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecruiterList;
