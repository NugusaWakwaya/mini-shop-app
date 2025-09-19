import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function DELETE(req: NextRequest) {
  try {
    const { cartId } = await req.json();
    await prisma.cart.delete({ where: { id: cartId } });
    return NextResponse.json({ message: "Removed from cart" });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
