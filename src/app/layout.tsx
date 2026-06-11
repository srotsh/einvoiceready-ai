import type { Metadata } from "next";
import "./globals.css";
import { PlausibleAnalytics } from "@/components/analytics/plausible";

export const metadata: Metadata = {
  title: "EInvoiceReadyUAE",
  description: "UAE e-invoicing readiness: PINT-AE validation, field mapping, readiness reports.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <PlausibleAnalytics />
        {children}
      </body>
    </html>
  );
}
