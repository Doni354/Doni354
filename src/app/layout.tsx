import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/shell/SmoothScrollProvider";
import { IntroProvider } from "@/components/shell/IntroProvider";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aidil Fitrah Romadhoni — Full-Stack Web Developer & IoT Systems Engineer",
  description:
    "Official portfolio of Aidil Fitrah Romadhoni (Doni / Doni354). Full-Stack Web Developer & Firebase Specialist building real-time IoT architectures, GoLang APIs, Laravel, and Next.js platforms. National Gold Medalist FIKSI 2024. Telkom University Surabaya.",
  keywords: [
    "Aidil Fitrah Romadhoni",
    "Doni",
    "Doni354",
    "doni_j354",
    "Full-Stack Web Developer",
    "Firebase Developer",
    "IoT Telemetry Engineer",
    "Telkom University Surabaya",
    "SMK Negeri 1 Boyolangu",
    "FIKSI 2024",
    "VeLinked",
    "Kasir.IDon",
    "GoLang",
    "Laravel",
    "Next.js",
  ],
  authors: [{ name: "Aidil Fitrah Romadhoni", url: "https://doni354.vercel.app/" }],
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/brand-logo.png",
  },
  openGraph: {
    type: "profile",
    siteName: "Aidil Fitrah Romadhoni — Portfolio",
    title: "Aidil Fitrah Romadhoni — Full-Stack Web Developer & IoT Systems Engineer",
    description:
      "Full-Stack Web Developer & Firebase Specialist. National Gold Medalist FIKSI 2024. Building real-time web ecosystems and IoT telemetry platforms.",
    url: "https://doni354.vercel.app/",
    images: [{ url: "https://doni354.vercel.app/assets/me.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aidil Fitrah Romadhoni — Full-Stack Web Developer & IoT Engineer",
    description:
      "Full-Stack Web Developer & Firebase Specialist. National Gold Medalist FIKSI 2024. Telkom University Surabaya.",
    images: ["https://doni354.vercel.app/assets/me.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://doni354.vercel.app/#person",
  name: "Aidil Fitrah Romadhoni",
  givenName: "Aidil Fitrah",
  familyName: "Romadhoni",
  additionalName: "Doni",
  alternateName: ["Doni", "Doni354", "doni_j354"],
  url: "https://doni354.vercel.app/",
  image: "https://doni354.vercel.app/assets/me.jpg",
  jobTitle: ["Full-Stack Web Developer", "IoT Systems Engineer", "Backend Developer"],
  description:
    "Aidil Fitrah Romadhoni (Doni) is a Full-Stack Web Developer and Firebase specialist studying Software Engineering at Telkom University Surabaya. National Winner FIKSI 2024 in Digital Technology.",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Telkom University Surabaya" },
    { "@type": "EducationalOrganization", name: "SMK Negeri 1 Boyolangu" },
  ],
  award: [
    "National Winner (Gold) — FIKSI 2024 Digital Technology Category (Kemendikbud)",
    "UKK SMK Rekayasa Perangkat Lunak Competency Certification — Kasir.IDon POS Platform",
  ],
  sameAs: [
    "https://github.com/Doni354",
    "https://www.linkedin.com/in/aidil-fitrah-romadhoni-61b49a2b3/",
    "https://www.instagram.com/doni_j354/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0e1013] text-[#f2f1ee] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <IntroProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </IntroProvider>
      </body>
    </html>
  );
}

