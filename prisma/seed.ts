import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data
  await prisma.comment.deleteMany({});
  await prisma.post.deleteMany({});
  await prisma.user.deleteMany({});

  // Create users
  const user1 = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice Johnson",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "bob@example.com",
      name: "Bob Smith",
    },
  });

  const user3 = await prisma.user.create({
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
        "GraphQL is a query language and runtime for APIs. It allows clients to request exactly the data they need.",
      published: true,
      authorId: user1.id,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Prisma ORM Best Practices",
      content:
        "Prisma is a modern ORM that makes working with databases easy and type-safe. Here are some best practices...",
      published: true,
      authorId: user1.id,
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "PostgreSQL Tips and Tricks",
      content:
        "PostgreSQL is a powerful open-source relational database. Learning these tips will make you more productive.",
      published: true,
      authorId: user2.id,
    },
  });

  const post4 = await prisma.post.create({
    data: {
      title: "Building Real-time Applications",
      content:
        "Real-time applications require careful consideration of data consistency and performance...",
      published: false,
      authorId: user3.id,
    },
  });

  // Create comments
  await prisma.comment.create({
    data: {
      content: "Great introduction to GraphQL! Very helpful.",
      postId: post1.id,
      authorId: user2.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "I find the examples really clear and easy to follow.",
      postId: post1.id,
      authorId: user3.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "Thanks for sharing these Prisma tips!",
      postId: post2.id,
      authorId: user2.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "This PostgreSQL guide is exactly what I needed.",
      postId: post3.id,
      authorId: user1.id,
    },
  });

  await prisma.comment.create({
    data: {
      content:
        "Looking forward to seeing the full real-time application post!",
      postId: post4.id,
      authorId: user1.id,
    },
  });

  console.log("Database seeded successfully!");
  console.log(`Created ${3} users, ${4} posts, and ${5} comments`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
