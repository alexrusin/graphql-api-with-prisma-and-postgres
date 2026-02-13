import { prisma } from "./lib/prisma";
import { MyContext } from "./server";
import { GraphQLError } from "graphql";

const typeDefs = `#graphql
  type User {
    email: String!
    id: ID!
    name: String
    posts: [Post!]!
  }
    
  type Post {
    content: String
    id: ID!
    published: Boolean!
    title: String!
    author: User
  }

  type Query {
    feed: [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    createUser(data: UserCreateInput!): User!
    createDraft(authorEmail: String, content: String, title: String!): Post!
    publish(id: ID!): Post
  }

  input UserCreateInput {
    email: String!
    name: String
    posts: [PostCreateWithoutAuthorInput!]
  }

  input PostCreateWithoutAuthorInput {
    content: String
    published: Boolean
    title: String!
  }

`;

const resolvers = {
  Query: {
    feed: (parent: undefined, args: undefined) => {  
      return prisma.post.findMany({
        where: { published: true },
      });
    },
    post: (parent: undefined, args: { id: string }) => {
      return prisma.post.findUnique({
        where: { id: Number(args.id) },
      });
    },
  },
  Mutation: {
    createDraft: (parent: undefined, args: { title: string; content: string; authorEmail: string; }, contextValue: MyContext) => {
      if (!contextValue.user?.roles.includes("contributor")) {
        throw new GraphQLError(
          "You are not authorized to perform this action",
          {
            extensions: {
              code: "UNAUTHORIZED",
              http: { status: 403 },
            },
          },
        );
      }
      return prisma.post.create({
        data: {
          title: args.title,
          content: args.content,
          published: false,
          ...(args.authorEmail && {
            author: {
              connect: { email: args.authorEmail },
            },
          }),
        },
      })
    },
    publish: (parent: undefined, args: { id: string; }, contextValue: MyContext) => {
      if (!contextValue.user?.roles.includes("editor")) {
        throw new GraphQLError(
          "You are not authorized to perform this action",
          {
            extensions: {
              code: "UNAUTHORIZED",
              http: { status: 403 },
            },
          },
        );
      }
      return prisma.post.update({
        where: { id: Number(args.id) },
        data: {
          published: true,
        },
      })
    },
    createUser: (parent: undefined, args: { data: { email: string; name: string; posts: Array<{ title: string; content?: string; published?: boolean; }>; }; }) => {
      return prisma.user.create({
        data: {
          email: args.data.email,
          name: args.data.name,
          posts: {
            create: args.data.posts,
          },
        },
      })
    },
  },

  User: {
    posts: (parent: { id: string; }) => {
      return prisma.user
        .findUnique({
          where: { id: Number(parent.id) },
        })
        .posts()
    },
  },
  Post: {
    content: (
      parent: { content: string | null },
      args: undefined,
      contextValue: MyContext,
    ) => {
      if (!contextValue.user) {
        return null;
      }
      return parent.content;
    },
    author: (parent: { id: string; }) => {
      return prisma.post
        .findUnique({
          where: { id: Number(parent.id) },
        })
        .author()
    },
  },
};

export { typeDefs, resolvers };
