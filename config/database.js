import mongoose from 'mongoose';

<<<<<<< HEAD
export default class MongoDBClient {
    static async connect() {
        try {
            const conn = await mongoose.connect((process.env.MONGODB_URI + "/" + process.env.MONGODB_DB_NAME) || 'mongodb://localhost:27017/Birbnb');
=======
export class MongoDBClient {
    static async connect() {
        try {
            const conn = await mongoose.connect(/*(process.env.MONGODB_URI + "/" + process.env.MONGODB_DB_NAME) ||*/ 'mongodb://localhost:27017/Birbnb');
>>>>>>> E2-Notificaciones
            
            console.log(`MongoDB is connected: ${conn.connection.host}`);
        } catch (error) {
            console.error(`Error: ${error.message}`);
            process.exit(1);
        }
    }
}