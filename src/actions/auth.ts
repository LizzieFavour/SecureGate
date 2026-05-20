"use server";

import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { RegisterSchema, ForgotPasswordSchema } from "@/schemas/auth";
import { generateVerificationToken, generatePasswordResetToken } from "@/services/tokens";
import { sendVerificationEmail, sendPasswordResetEmail } from "@/services/email";
import { rateLimit } from "@/services/rate-limit";
import { headers } from "next/headers";

export async function registerAction(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const validatedFields = RegisterSchema.safeParse(data);

    if (!validatedFields.success) {
      return { error: "Invalid input fields." };
    }

    const { email, password, name } = validatedFields.data;

    const existingUser = await db.user.findUnique({
      where: { email },
    });

    // Never reveal account existence in real world, but for registration, 
    // it's acceptable to say email is in use, or just silently send email.
    // For security, if it exists, we just send a verification email if it's not verified yet.
    if (existingUser) {
       if (!existingUser.emailVerified) {
         const token = await generateVerificationToken(existingUser.email);
         await sendVerificationEmail(existingUser.email, token.token);
         return { success: "Verification email sent!" };
       }
       return { error: "Email already in use." };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    const token = await generateVerificationToken(email);
    await sendVerificationEmail(email, token.token);

    return { success: "Confirmation email sent!" };
  } catch (error) {
    console.error(error);
    return { error: "Something went wrong." };
  }
}

export async function forgotPasswordAction(formData: FormData) {
  try {
    const ip = headers().get("x-forwarded-for") || "127.0.0.1";
    const { success: rateLimitSuccess } = await rateLimit.limit(`forgot-password_${ip}`);

    if (!rateLimitSuccess) {
      return { error: "Too many requests. Please try again later." };
    }

    const data = Object.fromEntries(formData.entries());
    const validatedFields = ForgotPasswordSchema.safeParse(data);

    if (!validatedFields.success) {
      return { error: "Invalid email address." };
    }

    const { email } = validatedFields.data;

    const user = await db.user.findUnique({
      where: { email },
    });

    // Always return success to avoid leaking account existence
    if (user && user.password) {
      const token = await generatePasswordResetToken(email);
      await sendPasswordResetEmail(email, token.token);
    }

    return { success: "If an account exists, a reset link has been sent." };
  } catch (error) {
    console.error(error);
    return { error: "Something went wrong." };
  }
}
