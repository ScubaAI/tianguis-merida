import { cookies } from "next/headers";

export interface CurrentUser {
  pubkey: string;
  npub: string;
  name?: string;
  picture?: string;
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("tianguis-user");

    if (!userCookie) {
      return null;
    }

    const user = JSON.parse(userCookie.value);
    return user;
  } catch {
    return null;
  }
}

export async function setCurrentUser(user: CurrentUser): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set("tianguis-user", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  });
}

export async function clearCurrentUser(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("tianguis-user");
}
