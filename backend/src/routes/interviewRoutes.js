import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/authMiddleware.js';
import {
    startInterview,
    getInterviewHistory,
    getInterview,
    submitAnswers,
} from '../controllers/interviewController.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(protect);
router.post('/start', upload.single('resume'), startInterview);
router.get('/', getInterviewHistory);
router.get('/:id', getInterview);
router.post('/:id/submit', submitAnswers);

export default router;
