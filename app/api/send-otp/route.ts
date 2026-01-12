import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import OTP from "@/models/OTP";
import nodemailer from "nodemailer";

interface SendOTPRequest {
    email: string;
}

export async function POST(req: Request) {
    try {
        const { email }: SendOTPRequest = await req.json();

        if (!email) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Email is required"
                },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid email format"
                },
                { status: 400 }
            );
        }

        await connectDB();

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const normalizedEmail = email.toLowerCase().trim();

        await OTP.deleteMany({ email: normalizedEmail });

        await OTP.create({
            email: normalizedEmail,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "OTP Verification",
            text: `Your OTP is ${otp}. Valid for 5 minutes.`,
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Send OTP Error:", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to send OTP";
        return NextResponse.json(
            {
                success: false,
                error: errorMessage
            },
            { status: 500 }
        );
    }
}
