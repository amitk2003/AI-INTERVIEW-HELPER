import mongoose from 'mongoose';

const SkillEvalSchema = new mongoose.Schema({
	skill: { type: String, required: true },
	score: { type: Number, required: true },
	justification: { type: String, required: true }
}, { _id: false });

const EvaluationSchema = new mongoose.Schema({
	candidate_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true },
	interview_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
	overall_summary: { type: String, required: true },
	skill_evaluation: { type: [SkillEvalSchema], required: true }
}, { timestamps: true, strict: true });

export default mongoose.model('Evaluation', EvaluationSchema);
