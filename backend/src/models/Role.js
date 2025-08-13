import mongoose from 'mongoose';

const RoleSchema = new mongoose.Schema({
	title: { type: String, required: true },
	description: { type: String, required: true },
}, { timestamps: true, strict: true });

export default mongoose.model('Role', RoleSchema);
