import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4">
            <motion.div
                className="text-center max-w-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* 404 Text */}
                <motion.div
                    className="mb-8"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <p className="text-9xl font-bold text-primary-600">404</p>
                </motion.div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>

                <p className="text-gray-600 text-lg mb-8">
                    Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
                </p>

                <Link to="/">
                    <Button className="flex items-center gap-2 mx-auto">
                        <ArrowLeft className="w-5 h-5" />
                        Back to Home
                    </Button>
                </Link>
            </motion.div>
        </div>
    );
};

export default NotFound;
