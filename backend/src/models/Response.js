import mongoose from 'mongoose';

const ResponseSchema = new mongoose.Schema({
	candidate_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true },
	interview_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
	question_id: { type: String, required: true },
	video_path: { type: String, required: true },
	transcript: { type: String },
	summary: { type: String },
	scores: {
		technical: { type: Number },
		communication: { type: Number }
	}
}, { timestamps: true, strict: true });

export default mongoose.model('Response', ResponseSchema);
