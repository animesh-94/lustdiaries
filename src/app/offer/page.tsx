import type { Metadata } from "next";
import { OfferLanding } from "@/components/OfferLanding";

export const metadata: Metadata = {
  title: "Special Wellness Offer — 100 Pills Free",
  description:
    "LustDiaries wellness offer: premium quality, domestic shipment, 24/7 customer support, and private checkout. Get 100 pills free on every order.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function OfferPage() {
  return <OfferLanding />;
}
