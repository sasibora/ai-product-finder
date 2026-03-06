import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; // The reference design uses Geist
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SmartCart AI",
  description: "Real-time Product Discovery powered by DeepSeek & Serper",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col antialiased ${geistSans.variable} ${geistMono.variable}`} style={{ fontFamily: '"Geist", sans-serif' }}>
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-dark bg-background-dark/80 backdrop-blur-md px-10 py-4">
              <div className="flex items-center gap-4 text-white">
                <div className="size-6 text-primary">
                  <span className="material-symbols-outlined text-2xl">shopping_cart</span>
                </div>
                <h2 className="text-white text-xl font-bold leading-tight tracking-tight">SmartCart AI</h2>
              </div>
              <div className="flex flex-1 justify-end gap-8">
                <div className="flex items-center gap-9 hidden md:flex">
                  <a className="text-slate-300 hover:text-white transition-colors text-sm font-medium leading-normal" href="#">Explore</a>
                  <a className="text-slate-300 hover:text-white transition-colors text-sm font-medium leading-normal" href="#">Price Alerts</a>
                  <a className="text-slate-300 hover:text-white transition-colors text-sm font-medium leading-normal" href="#">History</a>
                </div>
                <div className="flex gap-4">
                  <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-transparent border border-border-dark hover:bg-surface-dark transition-colors text-white text-sm font-medium leading-normal">
                    <span className="truncate">Sign In</span>
                  </button>
                  <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-primary/90 transition-colors text-background-dark text-sm font-bold leading-normal">
                    <span className="truncate">Sign Up</span>
                  </button>
                </div>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 hidden sm:block delay-100" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCD2Q1lu9M8ZUae69PxVVyB_rC5d49c86hK8bicSQzJrlPl70ZJO-wWaZPUYvOE1ni6VUfxTYdTvN7mjmr3GAFWEs5vKKL8V8eTkE-mN8uYwCpr_D6Hb648HsdkQITpeopOcT6QdTnwKjnxhbxs79KdBEhSHLPaC1CxZFef26WTTbYy4ch7qUV7mODGvuNA30LxxHPD8z9orQGJ3jx4IlWHzrXaXgZB6DjLeSw5tQijSlZeu9DBp-EZVRPyqIENpZMrnhYnG9Opu4uF")' }}></div>
              </div>
            </header>

            <main className="flex-1 flex flex-col justify-center px-4 sm:px-10 lg:px-40 py-10">
              <div className="layout-content-container flex flex-col max-w-[960px] mx-auto w-full flex-1 justify-center">
                <div className="@container w-full">
                  {children}
                </div>
              </div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
