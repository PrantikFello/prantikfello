import type { Metadata } from "next";
import "./globals.css";
import { LocalThemeProvider } from "@/components/Theme/themeProvider";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prantik Roy",
  description: "This is my portfolio website.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) { 



  return (
    <html lang="en" suppressHydrationWarning className="h-screen">
      <body
        className="h-screen flex flex-col font-sans transition-colors duration-200"
        style={{
          backgroundColor: "var(--alpha)",
          color: "var(--beta)",
        }}
      >
        <LocalThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header
            className="sticky top-0 z-50 border-b backdrop-blur"
            style={{
              borderColor: "var(--alpha-7)",
              backgroundColor: "var(--alpha-1)",
            }}
          >
  
            <nav className="max-w-6xl mx-auto px-2 md:px-6 h-16 flex items-center justify-between">
    <Link
        href="/"
        className="font-mono font-bold tracking-tight text-sm flex items-center gap-1.5"
    >
        <span style={{ color: "var(--link-number)" }} className="flex-nowrap text-nowrap">00//^v</span> PRANTIK_ROY
    </Link>
    
    <div className="flex gap-2 md:gap-3 text-sm font-extrabold font-mono">
        <Link
            href="/Profile"
            className="inline-flex items-center justify-center px-3 py-1.5 rounded-none bg-alpha border border-beta-1 text-beta-1 shadow-[2px_2px_0_var(--color-beta-1)] transition-all duration-[120ms] [transition-timing-function:cubic-bezier(0.68,-0.55,0.27,1.55)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--color-beta-1)] hover:bg-beta-1 hover:text-alpha active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0_0_var(--color-beta-1)]"
        >
            Profile
        </Link>
        
        <Link
            href="/MyProjects"
            className="inline-flex items-center justify-center px-3 py-1.5 rounded-none bg-alpha border border-beta-1 text-beta-1 shadow-[2px_2px_0_var(--color-beta-1)] transition-all duration-[120ms] [transition-timing-function:cubic-bezier(0.68,-0.55,0.27,1.55)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--color-beta-1)] hover:bg-beta-1 hover:text-alpha active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0_0_var(--color-beta-1)]"
        >
            Projects
        </Link>
        
        <Link
            href="/PlantRepo"
            className="inline-flex items-center justify-center px-3 py-1.5 rounded-none bg-alpha border border-beta-1 text-beta-1 shadow-[2px_2px_0_var(--color-beta-1)] transition-all duration-[120ms] [transition-timing-function:cubic-bezier(0.68,-0.55,0.27,1.55)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_var(--color-beta-1)] hover:bg-beta-1 hover:text-alpha active:translate-x-[2px] active:translate-y-[2px] active:shadow-[0_0_var(--color-beta-1)]"
        >
            Ground
        </Link>
    </div>
</nav>
          </header>

          <main
            className="flex-1 w-full w full"
          >
            {children}
          </main>
        </LocalThemeProvider>
      </body>
    </html>
  );
}