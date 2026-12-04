import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
export const metadata: Metadata = {
  title: "CampusLoop | Turning campus waste into livelihoods",
  description:
    "A campus recycling and rewards demonstration platform by Team Impact_X.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
            {children}
        </StoreProvider>
      </body>
    </html>
  );
}
