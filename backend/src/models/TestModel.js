import mongoose from 'mongoose';

const testModelSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            default: '',
        },
        status: {
            type: String,
            enum: ['active', 'inactive'],
            default: 'active',
        },
    },
    { timestamps: true }
);

export const TestModel = mongoose.model('TestModel', testModelSchema);

export default TestModel;
