import express from 'express';
import {
    healthCheck,
    getAllTestItems,
    createTestItem,
    getTestItemById,
    updateTestItem,
    deleteTestItem,
} from '../controllers/testController.js';

const router = express.Router();

// Health check route
router.get('/health', healthCheck);

// Test API routes (CRUD operations)
router.get('/test-items', getAllTestItems);
router.post('/test-items', createTestItem);
router.get('/test-items/:id', getTestItemById);
router.put('/test-items/:id', updateTestItem);
router.delete('/test-items/:id', deleteTestItem);

export default router;
