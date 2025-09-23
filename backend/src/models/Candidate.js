import mongoose from 'mongoose';

const CandidateSchema = new mongoose.Schema({
	name: { type: String, required: true },
	email: { type: String, required: true },
	role_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
	interview_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true }
}, { timestamps: true, strict: true });

export default mongoose.model('Candidate', CandidateSchema);
 