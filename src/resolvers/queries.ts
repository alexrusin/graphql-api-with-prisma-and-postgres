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

  searchPosts: async (_parent, args) => {
    const searchQuery = args.query.trim();
    if (!searchQuery) {
      return [];
    }

    // Use Prisma raw query to search using PostgreSQL full-text search with ranking
    const results = await prisma.$queryRaw`
      SELECT id, title, content, published,
        ts_rank(search_vector, websearch_to_tsquery('english', ${searchQuery})) AS rank
      FROM "Post"
      WHERE search_vector @@ websearch_to_tsquery('english', ${searchQuery})
      ORDER BY rank DESC
    `;

    return (results as any[]).map((post) => ({
      ...post,
      id: String(post.id),
      rank: Number(post.rank),
    })) as any;
  },
};
