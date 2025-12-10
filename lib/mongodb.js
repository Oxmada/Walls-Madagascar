import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI; // à définir dans .env
const options = {};

let client;
let clientPromise;

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI doit être défini dans .env");
}

if (process.env.NODE_ENV === "development") {
  // Reuse client in development pour éviter trop de connexions
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;

