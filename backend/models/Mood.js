import mongoose from 'mongoose';

const moodSchema = new mongoose.Schema({
  // userId: {
  //   type: String,
  //   required: true,
  // },
  date: {
    type: String, // e.g., '2025-07-22'
    required: true,
  },
  mood: {
    type: String,
    required: true,
  },
  emoji: {
    type: String,
    required: true,
  },
});

const Mood = mongoose.model('Mood', moodSchema);
export default Mood;
