import { NextResponse } from "next/server";

declare global {
  var users: any[] | undefined;
}
let users: any[] = global.users || [];
global.users = users;

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const url = new URL(req.url);
  const username = url.searchParams.get("username");
s
  const user = users.find(u => u.username === username);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  user.cart = user.cart.filter(item => item.id !== params.id);

  return NextResponse.json(user.cart);
}
