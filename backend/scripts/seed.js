import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import Role from '../src/models/Role.js';
import Interview from '../src/models/Interview.js';

const MONGO_URL = process.env.MONGO_URI;

async function seed() {
  await mongoose.connect(MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true });

  // Insert Role
  const role = await Role.create({
    title: 'Frontend Developer',
    description: 'Responsible for developing UI components using React.js...'
  });

  // Insert Interview
  const interview = await Interview.create({
    role_id: role._id,
    introduction: "Hi — thanks for applying to the Frontend Developer role. We'll ask 6 short questions. Please keep answers under 3 minutes.",
    questions: [
      { q_id: 'q1', text: "Tell us about your React experience and the largest app you've built.", type: 'technical' },
      { q_id: 'q2', text: "Describe a time you improved UX in a product.", type: 'behavioral' }
    ]
  });

  console.log('Seeded role and interview:', role, interview);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
