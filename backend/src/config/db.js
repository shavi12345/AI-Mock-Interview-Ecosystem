import mongoose from 'mongoose';
import dns from 'node:dns';

export const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            console.warn('⚠️  MONGO_URI not found in environment variables');
            console.log('🔄 Running without database connection');
            return false;
        }

        if (mongoURI.startsWith('mongodb+srv://')) {
            const dnsServers = process.env.DNS_SERVERS?.split(',')
                .map(server => server.trim())
                .filter(Boolean) || ['8.8.8.8', '1.1.1.1'];

            dns.setServers(dnsServers);
        }

        await mongoose.connect(mongoURI);

        console.log('✅ MongoDB connected successfully');
        return true;
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        console.log('🔄 Running without database connection');
        return false;
    }
};

export default connectDB;
