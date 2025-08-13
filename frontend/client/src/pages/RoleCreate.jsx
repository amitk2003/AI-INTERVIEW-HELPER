
import React, { useState } from 'react';
import axios from 'axios';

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
			// POST to /api/interviews with role payload
			const res = await axios.post('/api/interviews', {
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
		<div style={{ maxWidth: 500, margin: '2rem auto', padding: '2rem', border: '1px solid #eee', borderRadius: 8 }}>
			<h2>Create Role & Generate Interview</h2>
			<form onSubmit={handleSubmit}>
				<div style={{ marginBottom: '1rem' }}>
					<label>Role Title</label>
					<input
						type="text"
						value={roleTitle}
						onChange={e => setRoleTitle(e.target.value)}
						required
						style={{ width: '100%', padding: 8, marginTop: 4 }}
					/>
				</div>
				<div style={{ marginBottom: '1rem' }}>
					<label>Role Description</label>
					<textarea
						value={roleDescription}
						onChange={e => setRoleDescription(e.target.value)}
						required
						rows={4}
						style={{ width: '100%', padding: 8, marginTop: 4 }}
					/>
				</div>
				<button type="submit" disabled={loading} style={{ padding: '0.5rem 1.5rem' }}>
					{loading ? 'Generating...' : 'Generate Interview'}
				</button>
			</form>
			{error && <div style={{ color: 'red', marginTop: '1rem' }}>{error}</div>}
			{interview && (
				<div style={{ marginTop: '2rem' }}>
					<h3>Introduction</h3>
					<p>{interview.introduction}</p>
					<h3>Questions</h3>
					<ol>
						{interview.questions?.map(q => (
							<li key={q.q_id || q.text}>{q.text}</li>
						))}
					</ol>
					{/* Candidate start link or auto-redirect can be added here */}
					<a href={`/candidate/start?interview_id=${interview._id}`}>Start Candidate Interview</a>
				</div>
			)}
		</div>
	);
};

export default RoleCreate;
