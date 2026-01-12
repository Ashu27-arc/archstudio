import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import OTP from "@/models/OTP";

interface VerifyOTPRequest {
    email: string;
    otp: string;
}

export async function POST(req: Request) {
    try {
        const { email, otp }: VerifyOTPRequest = await req.json();

        if (!email || !otp) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Email and OTP are required"
                },
                { status: 400 }
            );
        }

        await connectDB();

        const record = await OTP.findOne({
            email: email.toLowerCase().trim(),
            otp
        });

        if (!record) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid OTP"
                },
                { status: 400 }
            );
        }

        if (record.expiresAt < new Date()) {
            await OTP.deleteMany({ email: email.toLowerCase().trim() });
            return NextResponse.json(
                {
                    success: false,
                    error: "OTP has expired"
                },
                { status: 400 }
            );
        }

        await OTP.deleteMany({ email: email.toLowerCase().trim() });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Verify OTP Error:", err);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to verify OTP"
            },
            { status: 500 }
        );
    }
}
