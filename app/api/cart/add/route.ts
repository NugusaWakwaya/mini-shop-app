import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client/extension";
import prisma from "@/lib/prisma"; // ✅ match your prisma.ts export

export async function POST(req: NextRequest) {
  try {
    const { userId, productId, quantity } = await req.json();

    if (!userId || !productId) {
      return NextResponse.json({ error: "Missing userId or productId" }, { status: 400 });
    }

    const cartItem = await prisma.cart.create({
      data: {
        userId,
        productId,
        quantity: quantity || 1,
      },
    });

    return NextResponse.json(cartItem);
  } catch (error: any) {
    console.error("Add to cart error:", error);
    return NextResponse.json({ error: "Failed to add item to cart" }, { status: 500 });
  }
}
