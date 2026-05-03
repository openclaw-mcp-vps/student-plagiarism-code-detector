import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeGuard – Student Plagiarism Code Detector",
  description: "Detect code plagiarism in student assignments. Compare submissions against GitHub, Stack Overflow, and previous work."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1cc4851a-ddc7-4813-a52b-14fdcdb6d6cf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
