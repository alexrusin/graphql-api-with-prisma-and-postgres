import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const alice = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice Johnson",
    },
  });

  const bob = await prisma.user.create({
    data: {
      email: "bob@example.com",
      name: "Bob Smith",
    },
  });

  const charlie = await prisma.user.create({
    data: {
      email: "charlie@example.com",
      name: "Charlie Brown",
    },
  });

  // Create posts
  const post1 = await prisma.post.create({
    data: {
      title: "Getting Started with GraphQL",
      content:
        "GraphQL is a query language for APIs. Learn the fundamentals and how it differs from REST.",
      published: true,
      authorId: alice.id,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Prisma ORM Best Practices",
      content:
        "Discover best practices for using Prisma ORM in production applications.",
      published: true,
      authorId: bob.id,
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "Building a Blog with Apollo and Express",
      content:
        "A comprehensive guide to building a modern blog API using Apollo Server and Express.",
      published: true,
      authorId: alice.id,
    },
  });

  const post4 = await prisma.post.create({
    data: {
      title: "Database Design Patterns",
      content:
        "Exploring common database design patterns, when to use them and why Prisma makes it easier to implement them.",
      published: false,
      authorId: charlie.id,
    },
  });

  // Create comments
  await prisma.comment.create({
    data: {
      content: "Great introduction! Very helpful for beginners.",
      postId: post1.id,
      authorId: bob.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "I had some trouble with queries. Can you elaborate more?",
      postId: post1.id,
      authorId: charlie.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "Thanks for sharing! This will help with my project.",
      postId: post2.id,
      authorId: alice.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "Excellent guide! Exactly what I needed.",
      postId: post3.id,
      authorId: bob.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "Looking forward to more posts on this topic.",
      postId: post3.id,
      authorId: charlie.id,
    },
  });

  console.log("Database seeded successfully!");
  console.log(`Created 3 users, 4 posts, and 5 comments`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
