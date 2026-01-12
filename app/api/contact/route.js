import {
    NextResponse
} from "next/server";
import connectDB from "@/lib/db";
import Contact from "@/models/Contact";

export async function POST(req) {
    try {
        const data = await req.json();

        if (!data.name || !data.email || !data.message) {
            return NextResponse.json({
                success: false,
                error: "All fields are required"
            }, {
                status: 400
            });
        }

        await connectDB();
        await Contact.create(data);
        return NextResponse.json({
            success: true,
            message: "Contact form submitted successfully"
        });
    } catch (err) {
        console.error("Contact Form Error:", err);
        return NextResponse.json({
            success: false,
            error: err.message || "Failed to submit contact form"
        }, {
            status: 500
        });
    }
}