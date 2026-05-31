import { ClerkProvider, SignInButton, UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Snail-Mail Subscription | Healing & Planning Letters",
  description: "Handcrafted monthly letters by post for healing, planning, and creative thinking.",
};

export default async function RootLayout({ children }) {
  const { userId } = await auth();

  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${playfair.variable} ${dmSans.variable} font-sans min-h-screen bg-background text-foreground flex flex-col`}>
          <header className="sticky top-0 z-50 glass-panel border-b border-white/20">
            <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
              <div className="font-serif text-2xl font-semibold tracking-wide text-secondary">
                Snail Mail
              </div>
              <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest">
                <a href="#" className="hover:text-secondary transition-colors">Our Story</a>
                <a href="#" className="hover:text-secondary transition-colors">Subscribe</a>
                <a href="#" className="hover:text-secondary transition-colors">Shop</a>
                <a href="#" className="hover:text-secondary transition-colors">Blog</a>
              </nav>
              
              <div>
                {!userId ? (
                  <SignInButton mode="modal">
                    <button className="bg-secondary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-secondary/90 transition-colors shadow-sm">
                      Log In
                    </button>
                  </SignInButton>
                ) : (
                  <div className="flex items-center gap-4">
                    <a href="/admin/studio" className="text-sm font-medium hover:text-secondary transition-colors">
                      Admin
                    </a>
                    <UserButton afterSignOutUrl="/" />
                  </div>
                )}
              </div>
            </div>
          </header>
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <footer className="bg-accent/30 py-12 text-center text-sm mt-auto border-t border-accent">
            <p>&copy; {new Date().getFullYear()} Snail-Mail Subscription. All rights reserved.</p>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
