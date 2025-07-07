import mongoose from 'mongoose';
import dotenv from 'dotenv'
dotenv.config()

export class MongoDBClient {
    static async connect() {
        try {
            const conn = await mongoose.connect(process_env.URL_MONGO || 'mongodb://localhost:27017/Birbnb'); 
            console.log(`MongoDB is connected: ${conn.connection.host}`);
        } catch (error) {
            console.error(`Error: ${error.message}`);
            process.exit(1);
        }
    }
}