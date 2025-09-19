import { NextRequest, NextResponse } from "next/server";
import prisma  from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const cartItems = await prisma.cart.findMany({
      where: { userId },
    });

    return NextResponse.json(cartItems);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
