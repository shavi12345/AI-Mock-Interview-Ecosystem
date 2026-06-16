import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
    },
    userAnswer: {
        type: String,
        default: '',
    },
    feedback: {
        type: String,
        default: '',
    },
    modelAnswer: {
        type: String,
        default: '',
    },
    score: {
        type: Number,
        default: 0,
    },
});

const interviewSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        jobTitle: {
            type: String,
            required: [true, 'Please add a job title'],
        },
        experienceLevel: {
            type: String,
            required: [true, 'Please add experience level'],
        },
        jobDescription: {
            type: String,
            default: '',
        },
        resumeUrl: {
            type: String,
            default: '',
        },
        questions: [questionSchema],
        overallScore: {
            type: Number,
            default: 0,
        },
        suggestions: {
            type: String,
            default: '',
        },
        status: {
            type: String,
            enum: ['pending', 'completed'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
);

const Interview = mongoose.model('Interview', interviewSchema);
export default Interview;
