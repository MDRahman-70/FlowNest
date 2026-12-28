import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";

const requestSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
});
const resetSchema = z.object({
  token: z.string().min(32),
  password: z.string().min(8).max(128),
});

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const requestResult = requestSchema.safeParse(body);
  if (requestResult.success) {
    const email = requestResult.data.email;
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const token = crypto.randomBytes(32).toString("hex");
      await prisma.verificationToken.create({
        data: {
          identifier: `password-reset:${email}`,
          token,
          expires: new Date(Date.now() + 60 * 60 * 1000),
        },
      });
      const baseUrl = process.env.AUTH_URL ?? "http://localhost:3000";
      await sendEmail({
        to: email,
        subject: "Reset your FlowNest password",
        html: `<p>Choose a new password:</p><p><a href="${baseUrl}/reset-password?token=${encodeURIComponent(token)}">Reset password</a></p>`,
      });
    }
    return NextResponse.json({ data: { requested: true } });
  }

  const resetResult = resetSchema.safeParse(body);
  if (!resetResult.success) {
    return NextResponse.json(
      { error: { code: "INVALID_INPUT", message: "Please provide a valid token and password." } },
      { status: 422 },
    );
  }

  const record = await prisma.verificationToken.findUnique({
    where: { token: resetResult.data.token },
  });
  if (!record?.identifier.startsWith("password-reset:") || record.expires < new Date()) {
    return NextResponse.json(
      { error: { code: "TOKEN_EXPIRED", message: "This reset link is expired." } },
      { status: 400 },
    );
  }

  const email = record.identifier.slice("password-reset:".length);
  const passwordHash = await bcrypt.hash(resetResult.data.password, 12);
  await prisma.$transaction([
    prisma.user.update({ where: { email }, data: { passwordHash } }),
    prisma.verificationToken.delete({ where: { token: resetResult.data.token } }),
  ]);

  return NextResponse.json({ data: { reset: true } });
}
