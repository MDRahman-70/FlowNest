import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({ token: z.string().min(32).max(128) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "The verification token is invalid." } },
      { status: 422 },
    );
  }

  const record = await prisma.verificationToken.findUnique({
    where: { token: parsed.data.token },
  });
  if (!record || record.expires < new Date()) {
    return NextResponse.json(
      { error: { code: "TOKEN_EXPIRED", message: "This verification link is expired." } },
      { status: 400 },
    );
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { email: record.identifier },
      data: { emailVerified: new Date() },
    }),
    prisma.verificationToken.delete({
      where: { token: parsed.data.token },
    }),
  ]);

  return NextResponse.json({ data: { verified: true } });
}
