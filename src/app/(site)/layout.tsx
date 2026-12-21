import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CircuitBackdrop } from "@/components/layout/CircuitBackdrop";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <CircuitBackdrop />
      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
