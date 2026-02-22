import { Resolvers } from "../generated/graphql";
import { prisma } from "../lib/prisma";

export const fieldResolvers: Resolvers = {
  User: {
    posts: (parent) => {
      return prisma.user
        .findUnique({
          where: { id: Number(parent.id) },
        })
        .posts()
        .then((posts) =>
          (posts || []).map((post) => ({
            ...post,
            id: String(post.id),
          })),
        ) as any;
    },
  },
  Post: {
    content: (parent) => {
      return parent.content ?? null;
    },
    author: (parent) => {
      return prisma.post
        .findUnique({
          where: { id: Number(parent.id) },
        })
        .author()
        .then((user) =>
          user
            ? {
                ...user,
                id: String(user.id),
              }
            : null,
        ) as any;
    },
  },
};
