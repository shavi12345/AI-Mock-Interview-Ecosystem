import { sendResponse, sendErrorResponse } from '../utils/responseHandler.js';
import { TestModel } from '../models/TestModel.js';

// Health check controller
export const healthCheck = (req, res) => {
    sendResponse(res, 200, true, 'Backend is running smoothly', {
        timestamp: new Date(),
        environment: process.env.NODE_ENV || 'development',
    });
};

// Get all test items
export const getAllTestItems = async (req, res) => {
    try {
        const items = await TestModel.find();
        sendResponse(res, 200, true, 'Test items fetched successfully', items);
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to fetch test items', error);
    }
};

// Create a test item
export const createTestItem = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        if (!title) {
            return sendErrorResponse(res, 400, 'Title is required');
        }

        const newItem = new TestModel({
            title,
            description,
            status: status || 'active',
        });

        await newItem.save();
        sendResponse(res, 201, true, 'Test item created successfully', newItem);
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to create test item', error);
    }
};

// Get test item by ID
export const getTestItemById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await TestModel.findById(id);

        if (!item) {
            return sendErrorResponse(res, 404, 'Test item not found');
        }

        sendResponse(res, 200, true, 'Test item fetched successfully', item);
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to fetch test item', error);
    }
};

// Update test item
export const updateTestItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        const updatedItem = await TestModel.findByIdAndUpdate(
            id,
            { title, description, status },
            { new: true, runValidators: true }
        );

        if (!updatedItem) {
            return sendErrorResponse(res, 404, 'Test item not found');
        }

        sendResponse(res, 200, true, 'Test item updated successfully', updatedItem);
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to update test item', error);
    }
};

// Delete test item
export const deleteTestItem = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedItem = await TestModel.findByIdAndDelete(id);

        if (!deletedItem) {
            return sendErrorResponse(res, 404, 'Test item not found');
        }

        sendResponse(res, 200, true, 'Test item deleted successfully', deletedItem);
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to delete test item', error);
    }
};
