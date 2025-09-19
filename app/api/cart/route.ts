import { NextResponse } from "next/server";

declare global {
  var users: any[] | undefined;
}
let users: any[] = global.users || [];
global.users = users;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const username = url.searchParams.get("username"); // pass ?username=... in fetch

  const user = users.find(u => u.username === username);
  return NextResponse.json(user ? user.cart : []);
}

export async function POST(req: Request) {
  const { username, product } = await req.json();
  const user = users.find(u => u.username === username);

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  user.cart.push(product);
  return NextResponse.json(user.cart);
}
