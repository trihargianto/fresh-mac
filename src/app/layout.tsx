import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import { DetailProvider } from "@/components/DetailProvider";
import { PicksProvider } from "@/components/PicksProvider";
import { SetupBar } from "@/components/SetupBar";
import { Toast } from "@/components/Toast";
import { TopNav } from "@/components/TopNav";
import "./globals.css";

const display = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Fresh Mac: what to install on a new Mac", template: "%s · Fresh Mac" },
  description: "Choose a mix of apps and command line tools for your new Mac and get one Homebrew command that installs them all.",
};

export const viewport: Viewport = {
  themeColor: "#FBFAF6",
  colorScheme: "light",
  // Paint under the notch; globals.css pads content back with safe-area insets.
  viewportFit: "cover",
  // The phone keyboard shrinks the layout viewport, so dvh-sized sheets stay above it.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <PicksProvider>
          <DetailProvider>
            <a href="#main" className="skip">
              Skip to content
            </a>
            <TopNav />
            <main id="main">{children}</main>
            <footer className="footer">
              <span className="footer-mark">Fresh Mac</span>
              <span>Your picks stay in this browser and the page address.</span>
              <span>Not affiliated with Apple or Homebrew.</span>
            </footer>
            <SetupBar />
            <Toast />
          </DetailProvider>
        </PicksProvider>
      </body>
    </html>
  );
}
