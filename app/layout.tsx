import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormHeatmap – See Where Users Abandon Your Forms",
  description: "Track cursor movement, field completion times, and identify exactly where users drop off in forms. Real-time heatmaps for e-commerce and conversion optimization."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="840f8441-0822-4fb4-bcee-7074c71de051"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
