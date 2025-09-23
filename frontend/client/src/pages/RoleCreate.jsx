import React, { useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import { Navbar } from '../components/Navbar';

const RoleCreate = () => {
  const [roleTitle, setRoleTitle] = useState('');
  const [roleDescription, setRoleDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [interview, setInterview] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setInterview(null);
    try {
      const res = await axios.get('http://localhost:3000/api/interviews', {
        role: {
          title: roleTitle,
          description: roleDescription,
        },
      });
      setInterview(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating interview');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
        <Header/>
        {/* <Navbar/> */}
        <div style={styles.container} className='bg-yellow-300'>
        
      <h2 style={styles.heading}>Create Role & Generate Interview</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>Role Title</label>
          <input
            type="text"
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            required
            style={styles.input}
            placeholder="Enter the role title..."
          />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Role Description</label>
          <textarea
            value={roleDescription}
            onChange={(e) => setRoleDescription(e.target.value)}
            required
            rows={4}
            style={styles.textarea}
            placeholder="Enter a brief role description..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {}),
          }}
        >
          {loading ? <span className="spinner"></span> : 'Generate Interview'}
        </button>
      </form>

      {error && <div style={styles.error}>{error}</div>}

      {interview && (
        <div style={styles.result}>
          <h3>Introduction</h3>
          <p>{interview.introduction}</p>
          <h3>Questions</h3>
          <ol>
            {interview.questions?.map((q) => (
              <li key={q.q_id || q.text}>{q.text}</li>
            ))}
          </ol>
          <a
            href={`/candidate/start?interview_id=${interview._id}`}
            style={styles.link}
          >
            Start Candidate Interview →
          </a>
        </div>
      )}

      <style>
        {`
          @media (max-width: 600px) {
            div[style*="maxWidth: 500px"] {
              margin: 1rem;
              padding: 1rem;
            }
          }
          .spinner {
            width: 18px;
            height: 18px;
            border: 2px solid #fff;
            border-top: 2px solid transparent;
            border-radius: 50%;
            display: inline-block;
            animation: spin 0.8s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
    </div>
    
  );
};

const styles = {
  container: {
    maxWidth: 500,
    margin: '2rem auto',
    padding: '2rem',
    border: '1px solid #eee',
    borderRadius: 8,
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    backgroundColor: 'blue',
    transition: '0.3s',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  field: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  input: {
    width: '100%',
    padding: '10px',
    borderRadius: 4,
    border: '1px solid #ccc',
    fontSize: '1rem',
    transition: 'border-color 0.3s',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    borderRadius: 4,
    border: '1px solid #ccc',
    fontSize: '1rem',
    resize: 'vertical',
    transition: 'border-color 0.3s',
  },
  button: {
    padding: '0.7rem 1.5rem',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'background-color 0.3s',
  },
  buttonDisabled: {
    backgroundColor: '#aaa',
    cursor: 'not-allowed',
  },
  error: {
    color: 'red',
    marginTop: '1rem',
    textAlign: 'center',
  },
  result: {
    marginTop: '2rem',
    padding: '1rem',
    borderRadius: 6,
    backgroundColor: '#f9f9f9',
  },
  link: {
    display: 'inline-block',
    marginTop: '1rem',
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
};

export default RoleCreate;
