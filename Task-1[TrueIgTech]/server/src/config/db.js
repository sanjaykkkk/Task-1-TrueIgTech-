import mongoose from 'mongoose';

let connection = null;

export async function connectToDatabase() {
  if (connection) {
    return connection;
  }

  const { MONGODB_URI } = process.env;
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined');
  }

  mongoose.set('strictQuery', true);

  connection = await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });

  return connection;
}
