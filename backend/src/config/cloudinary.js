import { v2 as cloudinary } from 'cloudinary';

export const configureCloudinary = () => {
    try {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });

        if (!process.env.CLOUDINARY_CLOUD_NAME) {
            console.warn('⚠️  Cloudinary credentials not found in environment variables');
            return false;
        }

        console.log('✅ Cloudinary configured successfully');
        return true;
    } catch (error) {
        console.error('❌ Cloudinary configuration failed:', error.message);
        return false;
    }
};

export default cloudinary;
