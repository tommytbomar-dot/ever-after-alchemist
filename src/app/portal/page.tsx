import type { Metadata } from "next";
import { ClientPortalDashboard } from "@/components/portal/ClientPortalDashboard";
import { EyebrowLabel } from "@/components/ui/MotionPrimitives";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const rawSiteUrl = (
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.everafteralchemist.com"
).replace(/\/$/, "");
const fullSiteUrl = `${rawSiteUrl}${basePath}`;

export const metadata: Metadata = {
  title: "Client Keepsake Portal",
  description:
    "Access your Ever After Alchemist event countdown, payment ledger, booth styling preferences, custom voice greeting script, and Digital Audio Keepsake Vault.",
  alternates: {
    canonical: `${fullSiteUrl}/portal/`,
  },
  openGraph: {
    title: "Client Keepsake Portal | The Ever After Alchemist",
    description:
      "Manage your East Texas telephone booth styling, custom greeting script, payment ledger, and Digital Audio Keepsake Vault.",
    url: `${fullSiteUrl}/portal/`,
    images: [
      {
        url: `${fullSiteUrl}/images/keepsake-vinyl-box.png`,
        width: 1200,
        height: 900,
        alt: "Custom cream vinyl keepsake record and walnut audio box",
      },
    ],
  },
};

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-[#FCFCF7]">
      {/* Editorial Header Band */}
      <section className="relative pt-28 md:pt-36 pb-12 md:pb-14 px-5 md:px-8 border-b border-[#E5DFD3]/80 bg-gradient-to-b from-[#F8F3EB] to-[#FCFCF7]">
        <div className="mx-auto max-w-[1160px] text-center space-y-4">
          <div className="flex justify-center">
            <EyebrowLabel>Private Couple Sanctuary</EyebrowLabel>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#2D2926] leading-[1.12] tracking-[0.07em]">
            Client Keepsake Portal
          </h1>
          <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#5E5A56] max-w-2xl mx-auto leading-relaxed">
            Your timeline, styling selections, custom greeting script, and heirloom audio vault — thoughtfully gathered in one calm place.
          </p>
        </div>
      </section>

      {/* Interactive Portal Workspace */}
      <div className="pt-10 md:pt-12">
        <ClientPortalDashboard />
      </div>
    </div>
  );
}
