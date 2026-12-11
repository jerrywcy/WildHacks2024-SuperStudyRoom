import { prisma } from "@/app/consts";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_request: NextRequest) {
  const reservations = await prisma.reservation.findMany({
    where: { start: { gte: new Date() } },
  });
  return NextResponse.json(reservations);
}
