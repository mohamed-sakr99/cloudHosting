import { DOMAIN } from "@/utils/constants";
import { Comments } from "@/generated/prisma/client";
//get all commnets
export async function getAllComments(token: string):Promise<Comments[]> {
  const response = await fetch(`${DOMAIN}/api/comments`, {
    headers: {
      cookie: `jwtToken=${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch comments");
  }

  return response.json();
}
