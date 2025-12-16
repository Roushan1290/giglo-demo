import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Giglo - Your Hyperlocal Gig Marketplace",
    description: "Connect with verified local workers for everyday services. Fast, affordable, and reliable. Find plumbers, electricians, cleaners, and more in your area.",
    keywords: "local workers, gig marketplace, home services, plumber, electrician, cleaner, India",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
