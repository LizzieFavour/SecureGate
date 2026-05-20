"use server";

import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { ResetPasswordSchema } from "@/schemas/auth";

export async function verifyEmailAction(token: string) {
  try {
    if (!token) return { error: "Missing token." };

    const existingToken = await db.verificationToken.findUnique({
      where: { token },
    });

    if (!existingToken) {
      return { error: "Invalid token." };
    }

    const hasExpired = new Date(existingToken.expires) < new Date();

    if (hasExpired) {
      return { error: "Token has expired." };
    }

    const user = await db.user.findUnique({
      where: { email: existingToken.email },
    });

    if (!user) {
      return { error: "Email does not exist." };
    }

    await db.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(),
        email: existingToken.email, // in case they were changing email, but here it's just verify
      },
    });

    await db.verificationToken.delete({
      where: { id: existingToken.id },
    });

    return { success: "Email verified successfully!" };
  } catch (error) {
    console.error(error);
    return { error: "Something went wrong." };
  }
}

export async function resetPasswordAction(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const validatedFields = ResetPasswordSchema.safeParse(data);

    if (!validatedFields.success) {
      return { error: "Invalid fields." };
    }

    const { password, token } = validatedFields.data;

    const existingToken = await db.passwordResetToken.findUnique({
      where: { token },
    });

    if (!existingToken) {
      return { error: "Invalid token." };
    }

    const hasExpired = new Date(existingToken.expires) < new Date();

    if (hasExpired) {
      return { error: "Token has expired." };
    }

    const user = await db.user.findUnique({
      where: { email: existingToken.email },
    });

    if (!user) {
      return { error: "User does not exist." };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await db.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    await db.passwordResetToken.delete({
      where: { id: existingToken.id },
    });

    return { success: "Password updated successfully!" };
  } catch (error) {
    console.error(error);
    return { error: "Something went wrong." };
  }
}
