"use client";
import { useState, ChangeEvent } from "react";
import axios, { AxiosError } from "axios";
import Link from "next/link";

interface FormData {
    name: string;
    email: string;
    message: string;
}

interface ErrorResponse {
    error?: string;
}

export default function ContactPage() {
    const [step, setStep] = useState<number>(1);
    const [otp, setOtp] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [form, setForm] = useState<FormData>({
        name: "",
        email: "",
        message: "",
    });

    const sendOTP = async (): Promise<void> => {
        try {
            if (!form.email || !form.name || !form.message) {
                alert("Please fill all fields");
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(form.email)) {
                alert("Please enter a valid email address");
                return;
            }

            setLoading(true);
            const response = await axios.post("/api/send-otp", { email: form.email });

            if (response.data.success) {
                setStep(2);
                alert("OTP sent successfully! Check your email.");
            }
        } catch (error) {
            console.error("Send OTP Error:", error);
            const axiosError = error as AxiosError<ErrorResponse>;
            const errorMessage = axiosError.response?.data?.error || "Failed to send OTP. Please try again.";
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const verifyOTP = async (): Promise<void> => {
        try {
            setLoading(true);
            const res = await axios.post("/api/verify-otp", {
                email: form.email,
                otp,
            });

            if (res.data.success) {
                await axios.post("/api/contact", form);
                alert("Form submitted successfully ✅");
                setForm({ name: "", email: "", message: "" });
                setOtp("");
                setStep(1);
            } else {
                const errorMessage = res.data.error || "Invalid or expired OTP ❌";
                alert(errorMessage);
            }
        } catch (error) {
            console.error("Verify OTP Error:", error);
            const axiosError = error as AxiosError<ErrorResponse>;
            const errorMessage = axiosError.response?.data?.error || "Failed to verify OTP. Please try again.";
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white cursor-pointer">
                            ARCH<span className="text-zinc-400">STUDIO</span>
                        </h1>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/#about" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">
                            About
                        </Link>
                        <Link href="/#projects" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">
                            Projects
                        </Link>
                        <Link href="/#services" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">
                            Services
                        </Link>
                        <Link href="/contact" className="text-sm bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-6 py-2 rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition">
                            Contact
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Contact Section */}
            <div className="pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        {/* Left Side - Info */}
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
                                Let's Create
                                <br />
                                <span className="text-zinc-400">Something Great</span>
                            </h1>
                            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
                                Have a project in mind? We'd love to hear about it. Fill out the form and our team will get back to you within 24 hours.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-zinc-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">Email</h3>
                                        <p className="text-zinc-600 dark:text-zinc-400">contact@archstudio.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-zinc-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">Phone</h3>
                                        <p className="text-zinc-600 dark:text-zinc-400">+1 (555) 123-4567</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-zinc-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">Office</h3>
                                        <p className="text-zinc-600 dark:text-zinc-400">123 Design Street, Creative City, CC 12345</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                                    {step === 1 ? "Send us a message" : "Verify your email"}
                                </h2>
                                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                                    {step === 1 ? "Fill in your details below" : "Enter the OTP sent to your email"}
                                </p>
                            </div>

                            {step === 1 && (
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2">Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter your name"
                                            className="w-full px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition"
                                            value={form.name}
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2">Email</label>
                                        <input
                                            type="email"
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition"
                                            value={form.email}
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2">Message</label>
                                        <textarea
                                            placeholder="Tell us about your project..."
                                            rows={4}
                                            className="w-full px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition resize-none"
                                            value={form.message}
                                            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setForm({ ...form, message: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        onClick={sendOTP}
                                        disabled={loading}
                                        className="w-full py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? "Sending..." : "Send OTP"}
                                    </button>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2">OTP Code</label>
                                        <input
                                            type="text"
                                            placeholder="Enter 6-digit OTP"
                                            maxLength={6}
                                            className="w-full px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white text-center text-2xl tracking-widest placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition"
                                            value={otp}
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => setOtp(e.target.value.replace(/\D/g, ""))}
                                        />
                                    </div>

                                    <button
                                        onClick={verifyOTP}
                                        disabled={loading || otp.length !== 6}
                                        className="w-full py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? "Verifying..." : "Verify OTP"}
                                    </button>

                                    <button
                                        onClick={() => setStep(1)}
                                        className="w-full py-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white text-sm transition"
                                    >
                                        ← Back to form
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-zinc-600 dark:text-zinc-400">© 2024 ArchStudio. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
