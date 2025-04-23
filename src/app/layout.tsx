import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import { Suspense } from "react";
import { ReactQueryClientProvider } from "@/providers";
import { Providers } from "./providers";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-instrumentsans",
});

export const metadata: Metadata = {
  title: {
    template: "%s | BeyondProxy",
    default: "Dashboard | BeyondProxy",
  },
  description: "BeyondProxy client area",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} antialiased`}>
        <Providers>
          <ToastContainer
            position="bottom-center"
            toastStyle={{
              borderRadius: "5px",
            }}
            className={"toast-container"}
          />
          <Suspense>
            <ReactQueryClientProvider>{children}</ReactQueryClientProvider>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
