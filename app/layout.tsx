import type { Metadata } from "next";
import { Rubik, Figtree } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lancer une dark kitchen | Chronologie ProKitchens",
  description:
    "Le parcours complet de votre dark kitchen, de la préparation du projet à l'ouverture officielle.",
  openGraph: {
    title: "Lancer une dark kitchen — la chronologie",
    description: "De la préparation du projet à l'ouverture officielle.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${rubik.variable} ${figtree.variable}`}>
      <body>
        {/* Warm ambient wash — sits behind everything */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute -top-40 -left-32 w-[700px] h-[700px] rounded-full blur-3xl opacity-[0.5] dark:opacity-[0.22] bg-[radial-gradient(circle,#5BC8C8_0%,transparent_65%)]" />
          <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.45] dark:opacity-[0.2] bg-[radial-gradient(circle,#E8A87C_0%,transparent_65%)]" />
          <div className="absolute -bottom-40 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.4] dark:opacity-[0.18] bg-[radial-gradient(circle,#C9503C_0%,transparent_70%)]" />
        </div>
        {children}
      </body>
    </html>
  );
}
