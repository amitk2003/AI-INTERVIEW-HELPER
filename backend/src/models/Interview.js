import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
	q_id: { type: String, required: true },
	text: { type: String, required: true },
	type: { type: String, required: true }
}, { _id: false });

const InterviewSchema = new mongoose.Schema({
	role_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
	introduction: { type: String, required: true },
	questions: { type: [QuestionSchema], required: true }
}, { timestamps: true, strict: true });

export default mongoose.model('Interview', InterviewSchema);
