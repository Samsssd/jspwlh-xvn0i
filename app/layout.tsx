import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Jspwlh — L'annuaire des artisans indépendants",
  description:
    "Le répertoire local qui met en relation artisans indépendants et propriétaires. Inscrivez votre entreprise, activez votre annonce, recevez des demandes.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="fr">
      <body className="min-h-screen bg-cream text-ink antialiased">
        <Header user={user ? { email: user.email ?? null } : null} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
