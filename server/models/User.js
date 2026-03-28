import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  currentClass: String,
  goals: String,
  learningStyle: {
    type: String,
    enum: ['Visual', 'Auditory', 'Hands-on', 'Mixed', ''],
  },
  productivityLevel: String,
  studyHabits: String,
  emotionalState: String,
  stressors: String,
  sleepQuality: Number, // 1-10
  biggestRoadblock: String,
  idealFuture: String,
});

const professionalSchema = new mongoose.Schema({
  profession: String,
  industry: String,
  currentRole: String,
  experienceLevel: String,
  workType: {
    type: String,
    enum: ['Remote', 'Hybrid', 'Office', ''],
  },
  careerGoals: String,
  coreValues: [String],
  workingHabits: String,
  workLifeBalance: String,
  burnoutLevel: Number, // 1-10
  biggestStressor: String,
  sleepQuality: Number, // 1-10
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: ['student', 'professional', 'admin'],
      default: 'student',
    },
    age: Number,
    // Role-specific data nested directly in the user document
    studentProfile: studentSchema,
    professionalProfile: professionalSchema,
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);
export default User;
