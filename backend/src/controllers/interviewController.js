import { sendResponse, sendErrorResponse } from '../utils/responseHandler.js';
import Interview from '../../models/Interview.js';

const includesAny = (value = '', patterns = []) => patterns.some((pattern) => pattern.test(value));

const detectInterviewTrack = ({ jobTitle = '', jobDescription = '' }) => {
    const source = `${jobTitle} ${jobDescription}`;

    if (includesAny(source, [/\b(dsa|data structure|algorithm|coding|placement|campus)\b/i])) return 'dsa';
    if (includesAny(source, [/\b(frontend|front-end|react|ui developer|web developer|javascript)\b/i])) return 'frontend';
    if (includesAny(source, [/\b(backend|back-end|node|express|api|server|database)\b/i])) return 'backend';
    if (includesAny(source, [/\b(full stack|fullstack|mern|mean)\b/i])) return 'fullstack';
    if (includesAny(source, [/\b(data analyst|data scientist|machine learning|ai|python|analytics)\b/i])) return 'data';
    if (includesAny(source, [/\b(devops|cloud|aws|docker|kubernetes|ci\/cd|sre)\b/i])) return 'devops';
    if (includesAny(source, [/\b(btech|b\.tech|computer science|cs|dbms|operating system|os|network|oop)\b/i])) return 'core-cs';
    if (includesAny(source, [/\b(hr|behavioral|communication|manager|leadership)\b/i])) return 'behavioral';

    return 'general';
};

const questionBanks = {
    dsa: ({ experienceLevel }) => [
        `Explain arrays, linked lists, stacks, and queues. For each structure, give one interview problem where it is useful.`,
        `Solve the two-sum problem. Compare brute force, sorting with two pointers, and hash map approaches with complexity.`,
        `How would you find the maximum subarray sum? Explain Kadane's algorithm and the edge case of all negative numbers.`,
        `Explain binary search and give two variations: first occurrence and search in a rotated sorted array.`,
        `How do you reverse a linked list iteratively and recursively? What are the time and space complexities?`,
        `How would you detect and remove a cycle in a linked list? Explain Floyd's algorithm step by step.`,
        `Compare BFS and DFS. When would you use BFS for shortest path and DFS for connected components?`,
        `Explain tree traversals: preorder, inorder, postorder, and level order. Where is each useful?`,
        `What is dynamic programming? Explain memoization vs tabulation using climbing stairs, knapsack, or longest common subsequence.`,
        `For a ${experienceLevel} BTech CS interview, how would you present approach, dry run, edge cases, and complexity before coding?`,
        `Design an approach to find the first non-repeating character in a string. Discuss Unicode, case sensitivity, and complexity.`,
        `Explain heap or priority queue with a problem such as top K frequent elements or merge K sorted lists.`,
    ],
    frontend: () => [
        `Explain how React rendering works. What causes a component to re-render and how do you reduce unnecessary renders?`,
        `What is the difference between controlled and uncontrolled components in React forms?`,
        `How would you build a responsive dashboard page that works well on mobile and desktop?`,
        `Explain useEffect dependency arrays and one common bug caused by stale closures.`,
        `How would you manage authentication state and protected routes in a React app?`,
        `What are accessibility basics you would check before shipping a form or modal?`,
        `How would you debug a slow frontend page with large lists or expensive calculations?`,
        `Explain how you would call a backend API, handle loading, errors, empty states, and retries.`,
    ],
    backend: () => [
        `Design a REST API for creating, listing, and submitting interview sessions. What routes and status codes would you use?`,
        `Explain authentication with JWT. Where should tokens be stored and how should protected routes work?`,
        `How would you validate request body data and handle errors consistently in Express?`,
        `Compare SQL and MongoDB for a user-interview-feedback application. What tradeoffs matter?`,
        `How would you design pagination, filtering, and sorting for interview history?`,
        `Explain middleware in Express and give examples for auth, logging, CORS, and error handling.`,
        `How would you prevent duplicate submissions or unauthorized access to another user's interview?`,
        `What indexes would you add for user interview history and why?`,
    ],
    fullstack: () => [
        `Walk through the full flow from login to dashboard data rendering in a MERN application.`,
        `How would you design the schema and API for webcam-enabled mock interviews?`,
        `Explain how the frontend should handle API loading states, optimistic UI, and error recovery.`,
        `How would you secure routes on both frontend and backend?`,
        `Describe how you would deploy a React and Node app with environment variables.`,
        `How would you debug a bug where the frontend says logged in but backend returns 401?`,
        `What would you log or monitor in production for an interview practice platform?`,
        `How would you structure components and services so the app stays maintainable?`,
    ],
    data: () => [
        `Explain a data analysis project from raw data to insight. How did you clean and validate the data?`,
        `What is the difference between supervised and unsupervised learning? Give examples.`,
        `How would you evaluate a classification model beyond accuracy?`,
        `Explain overfitting and underfitting. How do you detect and reduce them?`,
        `Write an approach to find missing values, outliers, and duplicate rows in a dataset.`,
        `How would you explain a model result to a non-technical stakeholder?`,
        `Compare SQL joins: inner, left, right, and full outer joins with examples.`,
        `What visualizations would you choose for trends, categories, distributions, and correlations?`,
    ],
    devops: () => [
        `Explain CI/CD. What stages would you add for a Node and React project?`,
        `How does Docker help with deployment consistency? What should go in a Dockerfile?`,
        `What is the difference between horizontal and vertical scaling?`,
        `How would you monitor uptime, latency, errors, and logs for this application?`,
        `Explain environment variables and secrets management in production.`,
        `How would you deploy frontend and backend services separately?`,
        `What is a reverse proxy and where would Nginx fit?`,
        `How would you handle rollback after a bad deployment?`,
    ],
    'core-cs': () => [
        `Explain process vs thread and when multithreading is useful.`,
        `What is deadlock? Explain the four necessary conditions and prevention strategies.`,
        `Explain normalization in DBMS and why 1NF, 2NF, and 3NF matter.`,
        `Compare TCP and UDP with real-world examples.`,
        `Explain OOP pillars: encapsulation, inheritance, polymorphism, and abstraction.`,
        `What happens when you type a URL in the browser and press Enter?`,
        `Explain indexing in databases. How can indexes improve or hurt performance?`,
        `Describe paging and segmentation in operating systems.`,
    ],
    behavioral: ({ jobTitle }) => [
        `Tell me about yourself for a ${jobTitle || 'target'} role in a concise and professional way.`,
        `Describe a difficult project or academic challenge and how you handled it.`,
        `Tell me about a time you worked in a team and resolved a disagreement.`,
        `What are your strengths and weaknesses for this role?`,
        `Why should we hire you for this position?`,
        `Describe a time you learned a new technology quickly.`,
        `How do you handle pressure before deadlines or interviews?`,
        `Where do you see yourself in the next two years?`,
    ],
    general: ({ jobTitle, experienceLevel, jobDescription }) => {
        const baseTitle = jobTitle || 'your target role';
        const questions = [
            `Tell me about your experience relevant to ${baseTitle}.`,
            `What are the top skills that make a ${experienceLevel} candidate successful in a ${baseTitle} role?`,
            `Describe a challenge you faced in a ${experienceLevel} ${baseTitle} position and how you resolved it.`,
            `How would you prioritize work when handling multiple ${baseTitle} tasks?`,
            `How do you stay current with trends and best practices for ${baseTitle}?`,
            `Walk me through a project that best proves you are ready for this role.`,
            `What would you do in your first 30 days if selected for this role?`,
        ];

        if (jobDescription) {
            questions.push(
                `How does your background align with this job description: ${jobDescription.slice(0, 140)}...`
            );
        }

        return questions;
    },
};

const generateInterviewQuestions = ({ jobTitle, experienceLevel, jobDescription }) => {
    const track = detectInterviewTrack({ jobTitle, jobDescription });
    const questions = questionBanks[track]({ jobTitle, experienceLevel, jobDescription });

    return questions.map((question) => ({ question }));
};

const countWords = (value = '') => value.trim().split(/\s+/).filter(Boolean).length;

const evaluateAnswer = (answer = '', question = '', index = 0) => {
    const words = countWords(answer);

    if (!words) {
        return {
            score: 0,
            feedback: 'No answer was submitted for this question. Add a direct response with examples from your experience.',
            modelAnswer: `A strong answer should directly address: "${question}" Then add a specific example, your actions, and the result.`,
        };
    }

    const detailScore = Math.min(40, words * 2);
    const structureScore = /\b(example|first|second|because|therefore|result|impact|challenge|solution)\b/i.test(answer)
        ? 25
        : 12;
    const roleScore = /\b(team|project|customer|user|business|technical|design|data|quality|delivery|complexity|edge case|array|linked list|stack|queue|tree|graph|dp|recursion|algorithm)\b/i.test(answer)
        ? 20
        : 10;
    const clarityScore = answer.length <= 1200 ? 15 : 10;
    const score = Math.min(100, detailScore + structureScore + roleScore + clarityScore);

    const feedback =
        score >= 80
            ? 'Strong response. You gave useful detail and connected your answer to practical outcomes. To improve further, quantify impact where possible.'
            : score >= 60
              ? 'Good foundation. Add a clearer situation-action-result structure and include one concrete metric, tradeoff, or lesson learned.'
              : 'This answer needs more depth. Start with a direct answer, then add a specific example, your individual contribution, and the result.';

    return {
        score,
        feedback,
        modelAnswer: `For question ${index + 1}, aim for a concise STAR-style response: name the situation, explain your action, connect it to the ${question.toLowerCase()}, and close with the result or learning.`,
    };
};

export const startInterview = async (req, res) => {
    try {
        const { jobTitle, experienceLevel, jobDescription } = req.body;

        if (!jobTitle || !experienceLevel) {
            return sendErrorResponse(res, 400, 'Job title and experience level are required');
        }

        const interview = new Interview({
            userId: req.user._id,
            jobTitle,
            experienceLevel,
            jobDescription: jobDescription || '',
            resumeUrl: req.file ? req.file.originalname : '',
            questions: generateInterviewQuestions({ jobTitle, experienceLevel, jobDescription }),
        });

        await interview.save();
        sendResponse(res, 201, true, 'Interview session created successfully', { interview });
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to start interview', error);
    }
};

export const getInterviewHistory = async (req, res) => {
    try {
        const interviews = await Interview.find({ userId: req.user._id }).sort({ createdAt: -1 });
        sendResponse(res, 200, true, 'Interview history fetched successfully', { interviews });
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to fetch interview history', error);
    }
};

export const getInterview = async (req, res) => {
    try {
        const { id } = req.params;
        const interview = await Interview.findById(id);

        if (!interview || interview.userId.toString() !== req.user._id.toString()) {
            return sendErrorResponse(res, 404, 'Interview session not found');
        }

        sendResponse(res, 200, true, 'Interview session fetched successfully', { interview });
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to fetch interview session', error);
    }
};

export const submitAnswers = async (req, res) => {
    try {
        const { id } = req.params;
        const { answers } = req.body;

        if (!Array.isArray(answers)) {
            return sendErrorResponse(res, 400, 'Answers must be provided as an array');
        }

        const interview = await Interview.findById(id);

        if (!interview || interview.userId.toString() !== req.user._id.toString()) {
            return sendErrorResponse(res, 404, 'Interview session not found');
        }

        interview.questions = interview.questions.map((question, index) => {
            const userAnswer = answers[index] || '';
            const evaluation = evaluateAnswer(userAnswer, question.question, index);

            return {
                ...question.toObject(),
                userAnswer,
                ...evaluation,
            };
        });
        interview.status = 'completed';
        interview.overallScore = Math.round(
            interview.questions.reduce((sum, question) => sum + question.score, 0) /
                Math.max(interview.questions.length, 1)
        );
        interview.suggestions =
            interview.overallScore >= 80
                ? 'Keep practicing with varied roles and focus on quantifying outcomes in each answer.'
                : interview.overallScore >= 60
                  ? 'Use a consistent STAR structure, include role-specific details, and close answers with measurable impact.'
                  : 'Focus on answering every question with a specific example, your personal action, and a clear result.';

        await interview.save();
        sendResponse(res, 200, true, 'Interview answers submitted successfully', { interview });
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to submit interview answers', error);
    }
};
