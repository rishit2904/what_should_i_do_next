import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "What Should I Do Next? | Your Intelligent Action Guide",
  description: "Stop overthinking, start doing. Get personalized next-action recommendations based on your goals, schedule, and energy levels.",
  keywords: ["productivity", "task management", "health tracking", "AI assistant", "student planner"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gradient-mesh antialiased">
        {children}
      </body>
    </html>
  );
}
