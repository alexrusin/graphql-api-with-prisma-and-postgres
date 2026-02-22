import { prisma } from "../lib/prisma";
import { AuthUserInterface } from "../server";

export async function getAuthUser(
  token: string,
): Promise<AuthUserInterface | null> {
  if (!token) {
    return null;
  }

  // get user id form token. For simplicity we assume the user id is 1;
  const userId = 7;
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    roles: ["user", "contributor", "editor"], // In a real application, you would fetch the user's roles from the database
  };
}
