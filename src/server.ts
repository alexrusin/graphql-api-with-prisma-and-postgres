import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import express from "express";
import http from "http";
import cors from "cors";
import { queryResolvers } from "./resolvers/queries";
import { mutationResolvers } from "./resolvers/mutations";
import { fieldResolvers } from "./resolvers/fields";
import type { Resolvers } from "./generated/graphql";
import { getAuthUser } from "./services/auth.service";
import { readFileSync } from "fs";

const typeDefs = readFileSync("./src/schema.graphql", { encoding: "utf-8" });

export interface MyContext {
  user: AuthUserInterface | null;
}

export interface AuthUserInterface {
    id: number;
    email: string;
    name: string;
    roles: string[];
}

const resolvers: Resolvers = {
  Query: queryResolvers,
  Mutation: mutationResolvers,
  ...fieldResolvers,
};

// Required logic for integrating with Express
const app = express();
// Our httpServer handles incoming requests to our Express app.
// Below, we tell Apollo Server to "drain" this httpServer,
// enabling our servers to shut down gracefully.
const httpServer = http.createServer(app);

const server = new ApolloServer<MyContext>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});
// Ensure we wait for our server to start
await server.start();

app.use(
  "/graphql",
  cors(),
  express.json(),
  // expressMiddleware accepts the same arguments:
  // an Apollo Server instance and optional configuration options
  expressMiddleware(server, {
    context: async ({ req, res }) => {
    const token = req.headers.authorization || '';
    const user = await getAuthUser(token);
    return { user };
  },
})
);

export default httpServer;
