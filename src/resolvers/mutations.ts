import { GraphQLError } from "graphql";
import { MutationResolvers } from "../generated/graphql";
import { prisma } from "../lib/prisma";

export const mutationResolvers: MutationResolvers = {
  createDraft: async (_parent, args, contextValue) => {
    if (!contextValue.user?.roles.includes("contributor")) {
      throw new GraphQLError("You are not authorized to perform this action", {
        extensions: {
          code: "UNAUTHORIZED",
          http: { status: 403 },
        },
      });
    }
    const post = await prisma.post.create({
      data: {
        title: args.title,
        content: args.content || undefined,
        published: false,
        ...(args.authorEmail && {
          author: {
            connect: { email: args.authorEmail },
          },
        }),
      },
    });
    return {
      ...post,
      id: String(post.id),
    } as any;
  },
  publish: async (_parent, args, contextValue) => {
    if (!contextValue.user?.roles.includes("editor")) {
      throw new GraphQLError("You are not authorized to perform this action", {
        extensions: {
          code: "UNAUTHORIZED",
          http: { status: 403 },
        },
      });
    }
    const post = await prisma.post.update({
      where: { id: Number(args.id) },
      data: {
        published: true,
      },
    });
    return {
      ...post,
      id: String(post.id),
    } as any;
  },
  createUser: async (_parent, args) => {
    const user = await prisma.user.create({
      data: {
        email: args.data.email,
        name: args.data.name as string,
        posts: {
          create: (args.data.posts || []) as any,
        },
      },
    });
    return {
      ...user,
      id: String(user.id),
    } as any;
  },
};
