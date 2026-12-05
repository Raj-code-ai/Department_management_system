
import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "@/components/providers/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Department CMS",
    template: "%s | Department CMS",
  },
  description:
    "University Department Content Management System — faculty, notices, achievements, gallery, and resources.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className:
                "!bg-white !text-academic-navy dark:!bg-academic-ink dark:!text-white !shadow-soft",
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
