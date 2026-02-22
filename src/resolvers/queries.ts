import { QueryResolvers } from "../generated/graphql";
import { prisma } from "../lib/prisma";

export const queryResolvers: QueryResolvers = {
  feed: async () => {
    const posts = await prisma.post.findMany({
      where: { published: true },
    });
    return posts.map((post) => ({
      ...post,
      id: String(post.id),
    })) as any;
  },
  post: async (_parent, args) => {
    const post = await prisma.post.findUnique({
      where: { id: Number(args.id) },
    });
    if (!post) return null;
    return {
      ...post,
      id: String(post.id),
    } as any;
  },
};
