import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import connectDB from "./db.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, ".env")
});

const app = express();
const PORT = Number(process.env.PORT) || 8000;
const COLLECTION_NAME = process.env.COLLECTION_NAME || "users";

const schema = buildSchema(`
  type User {
    id: ID!
    name: String
    role: String
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, role: String!): User
  }
`);

const getUsersCollection = () => {
  if (!mongoose.connection.db) {
    throw new Error("MongoDB is not connected.");
  }
  return mongoose.connection.db.collection(COLLECTION_NAME);
};

const formatUser = (document) => {
  if (!document) return null;

  return {
    id: document._id.toString(),
    name: document.name ?? null,
    role: document.role ?? null
  };
};

const rootValue = {
  users: async () => {
    const documents = await getUsersCollection().find({}).toArray();
    return documents.map(formatUser);
  },

  user: async ({ id }) => {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;

    const document = await getUsersCollection().findOne({
      _id: new mongoose.Types.ObjectId(id)
    });

    return formatUser(document);
  },

  addUser: async ({ name, role }) => {
    const document = { name, role };
    const result = await getUsersCollection().insertOne(document);

    return formatUser({
      _id: result.insertedId,
      ...document
    });
  }
};

app.get("/", (_req, res) => {
  res.send("GraphQL API is running. Use POST /graphql.");
});

app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue
  })
);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
      console.log(`Reading collection: ${COLLECTION_NAME}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
