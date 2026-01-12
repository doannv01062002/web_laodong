import type { Metadata } from "next";
import { Geist, Geist_Mono, Public_Sans } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LaoDongConnect - Kết nối lao động phổ thông",
  description: "Nền tảng kết nối lao động phổ thông hàng đầu Việt Nam. Tìm thợ lành nghề, giúp việc, sửa chữa một cách nhanh chóng và uy tín.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries" />
        <script id="tailwind-config">
          {`tailwind.config = {
            darkMode: "class",
            theme: {
              extend: {
                colors: {
                  primary: "#2970ff",
                  "primary-dark": "#1a50c4",
                  "background-light": "#f7f7f7",
                  "background-dark": "#1e2a3e",
                  "surface-light": "#ffffff",
                  "surface-dark": "#2d3b55",
                  "text-main": "#0c121d",
                  "text-sub": "#4563a1",
                },
                fontFamily: {
                  display: ["Public Sans", "sans-serif"],
                  body: ["Public Sans", "sans-serif"],
                },
                borderRadius: {
                  DEFAULT: "0.375rem",
                  lg: "0.5rem",
                  xl: "0.75rem",
                  "2xl": "1rem",
                  full: "9999px",
                },
              },
            },
          };`}
        </script>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${publicSans.variable} font-display bg-background-light dark:bg-background-dark text-text-main dark:text-white antialiased transition-colors duration-200`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
