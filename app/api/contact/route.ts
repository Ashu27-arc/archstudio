import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Contact from "@/models/Contact";

interface ContactData {
    name: string;
    email: string;
    message: string;
}

export async function POST(req: Request) {
    try {
        const data: ContactData = await req.json();

        if (!data.name || !data.email || !data.message) {
            return NextResponse.json(
                {
                    success: false,
                    error: "All fields are required"
                },
                { status: 400 }
            );
        }

        await connectDB();
        await Contact.create(data);
        return NextResponse.json({
            success: true,
            message: "Contact form submitted successfully"
        });
    } catch (err) {
        console.error("Contact Form Error:", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to submit contact form";
        return NextResponse.json(
            {
                success: false,
                error: errorMessage
            },
            { status: 500 }
        );
    }
}
