import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { SettingsProvider } from "@/hooks/useSettings";
import { db } from "@/lib/db";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Dynamic metadata from DB settings
async function getSettingsMetadata() {
  try {
    const settings = await db.setting.findMany()
    const map: Record<string, string> = {}
    settings.forEach(s => { map[s.key] = s.value })

    let universityName = 'University'
    try {
      const parsed = JSON.parse(map.university_name || '{}')
      universityName = parsed.en || parsed.ar || map.university_name || 'University'
    } catch {
      universityName = map.university_name || 'University'
    }

    let seoTitle = map.seo_title || ''
    try {
      const parsed = JSON.parse(seoTitle)
      seoTitle = parsed.en || seoTitle
    } catch { /* use as-is */ }

    let seoDescription = map.seo_description || ''
    try {
      const parsed = JSON.parse(seoDescription)
      seoDescription = parsed.en || seoDescription
    } catch { /* use as-is */ }

    let seoKeywords = map.seo_keywords || ''
    try {
      const parsed = JSON.parse(seoKeywords)
      seoKeywords = parsed.en || seoKeywords
    } catch { /* use as-is */ }

    const tagline = map.university_tagline
      ? (() => { try { const p = JSON.parse(map.university_tagline); return p.en || p.ar || map.university_tagline } catch { return map.university_tagline } })()
      : 'Excellence in Education'

    return {
      title: seoTitle || `${universityName} - ${tagline}`,
      description: seoDescription || `${universityName}: A world-class institution committed to excellence in education, research, and innovation. Explore our faculties, programs, and campus life.`,
      keywords: seoKeywords ? seoKeywords.split(',').map(k => k.trim()) : [universityName, "university", "education", "research"],
    }
  } catch {
    return {
      title: "University - Excellence in Education",
      description: "A world-class institution committed to excellence in education, research, and innovation.",
      keywords: ["university", "education", "research"],
    }
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getSettingsMetadata()
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    icons: {
      icon: "/logo.svg",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let lang = "en";
  let dir = "ltr";
  try {
    const cookieStore = await cookies();
    const langCookie = cookieStore.get("lang");
    if (langCookie?.value === "ar") {
      lang = "ar";
      dir = "rtl";
    }
  } catch {
    // cookies() may fail in some contexts, use defaults
  }

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SettingsProvider>
            {children}
            <Toaster position="top-right" />
          </SettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
