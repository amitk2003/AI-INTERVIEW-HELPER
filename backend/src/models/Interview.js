// import mongoose from 'mongoose';

// const interviewSchema = new mongoose.Schema({
//   role_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
//   introduction: String,
//   questions: [{
//     q_id: String,
//     text: String,
//     type: String
//   }],
//   created_at: { type: Date, default: Date.now }
// });

// export default mongoose.model('Interview', interviewSchema);


import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  q_id: { type: String, required: true },
  text: { type: String, required: true },
  type: { type: String, required: true }
});

const interviewSchema = new mongoose.Schema({
  role_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
  introduction: String,
  questions: [questionSchema], // Array of question subdocuments
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model('Interview', interviewSchema);
