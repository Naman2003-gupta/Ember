import Mood from '../models/Mood.js';

// Add or Update Mood
export const setMood = async (req, res) => {
  try {
    const { userId, date, mood, emoji } = req.body;

    const existing = await Mood.findOne({ userId, date });

    if (existing) {
      existing.mood = mood;
      existing.emoji = emoji;
      await existing.save();
      return res.status(200).json({ message: 'Mood updated', mood: existing });
    }

    const newMood = new Mood({ userId, date, mood, emoji });
    await newMood.save();
    res.status(201).json({ message: 'Mood saved', mood: newMood });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get All Moods for a User
export const getMoods = async (req, res) => {
  try {
    const { userId } = req.params;
    const moods = await Mood.find({ userId });
    res.status(200).json(moods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
