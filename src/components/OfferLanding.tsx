"use client";

import { motion } from "motion/react";
import { ArrowRight, Headphones, Leaf, ShieldCheck, Truck } from "lucide-react";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const STAMINEXA_URL = "https://staminexa.com/";

const TRUST_FEATURES = [
  {
    icon: Leaf,
    title: "Premium",
    subtitle: "Quality",
    bgClass: "bg-[#EEF8F0] border-[#DCEFE0]",
    iconWrapClass: "bg-[#D5F0DA] text-[#15803D]",
  },
  {
    icon: Truck,
    title: "Domestic",
    subtitle: "Shipment",
    bgClass: "bg-[#EEF4FE] border-[#DCE7FA]",
    iconWrapClass: "bg-[#D9E7FD] text-[#2563EB]",
  },
  {
    icon: ShieldCheck,
    title: "Your Privacy",
    subtitle: "Our Priority",
    bgClass: "bg-[#EEF8F0] border-[#DCEFE0]",
    iconWrapClass: "bg-[#D5F0DA] text-[#15803D]",
  },
  {
    icon: Headphones,
    title: "24/7",
    subtitle: "Customer Support",
    bgClass: "bg-[#EEF4FE] border-[#DCE7FA]",
    iconWrapClass: "bg-[#D9E7FD] text-[#2563EB]",
  },
];

function LeafBackdropLeft() {
  return (
    <svg
      viewBox="0 0 340 620"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute left-0 top-0 h-full w-28 sm:w-56 lg:w-80 opacity-45 sm:opacity-85 select-none"
      aria-hidden="true"
    >
      <path
        d="M-30 20C95 35 190 120 205 245C105 235 15 175 -30 20Z"
        fill="url(#leaf-lg-1)"
      />
      <path
        d="M-40 165C60 190 140 270 150 385C65 370 -10 295 -40 165Z"
        fill="url(#leaf-lg-2)"
      />
      <path
        d="M-20 340C115 360 220 450 235 585C120 570 15 495 -20 340Z"
        fill="url(#leaf-lg-3)"
      />
      <defs>
        <linearGradient id="leaf-lg-1" x1="-20" y1="20" x2="200" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5BB957" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#CBEAD0" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="leaf-lg-2" x1="-40" y1="170" x2="150" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#77C971" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E1F5E4" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="leaf-lg-3" x1="-20" y1="340" x2="230" y2="580" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#65BE60" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#D7F0DA" stopOpacity="0.14" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LeafBackdropRight() {
  return (
    <svg
      viewBox="0 0 340 620"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute right-0 top-0 h-full w-28 sm:w-56 lg:w-80 opacity-45 sm:opacity-85 select-none"
      aria-hidden="true"
    >
      <path
        d="M370 30C245 45 150 130 135 255C235 245 325 185 370 30Z"
        fill="url(#leaf-rg-1)"
      />
      <path
        d="M380 185C280 210 200 290 190 405C275 390 350 315 380 185Z"
        fill="url(#leaf-rg-2)"
      />
      <path
        d="M360 355C225 375 120 465 105 595C220 580 325 505 360 355Z"
        fill="url(#leaf-rg-3)"
      />
      <defs>
        <linearGradient id="leaf-rg-1" x1="370" y1="30" x2="135" y2="255" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5BB957" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#CBEAD0" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="leaf-rg-2" x1="380" y1="185" x2="190" y2="405" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#77C971" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E1F5E4" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="leaf-rg-3" x1="360" y1="355" x2="105" y2="595" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#65BE60" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#D7F0DA" stopOpacity="0.14" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SafeCheckoutBadges() {
  return (
    <div className="relative mx-auto mt-8 sm:mt-9 w-full max-w-[540px]">
      {/* Floating top pill badge */}
      <div className="relative z-10 mx-auto -mb-3.5 w-fit rounded-full bg-[#5A5FA8] px-4 sm:px-5 py-1 text-center text-[11px] sm:text-[0.82rem] font-extrabold tracking-wide text-white shadow-sm">
        Guaranteed <span className="text-[#45EC87]">SAFE</span> Checkout
      </div>

      {/* Rounded bordered trust box */}
      <div className="rounded-2xl border-2 border-[#5A5FA8] bg-white/95 px-3 sm:px-6 pb-4 pt-6 shadow-[0_14px_34px_-16px_rgba(67,74,160,0.28)]">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {/* 100% Satisfaction Seal */}
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#D99B07] bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-center shadow-2xs">
            <span className="text-[9px] sm:text-[10px] font-black leading-none text-[#1F1A06]">
              100%
            </span>
            <span className="text-[6px] sm:text-[6.5px] font-bold uppercase tracking-tighter text-[#1F1A06]">
              Guaranteed
            </span>
          </div>

          {/* McAfee SECURE */}
          <div className="flex h-9 sm:h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2 sm:px-2.5 shadow-2xs">
            <span className="flex h-5 w-4 sm:h-6 sm:w-5 items-center justify-center rounded-b-md bg-[#C8102E] text-[9px] sm:text-[10px] font-black text-white">
              M
            </span>
            <div className="leading-none">
              <div className="text-[9px] sm:text-[10px] font-extrabold text-[#111827]">
                McAfee
              </div>
              <div className="text-[7px] sm:text-[8px] font-bold tracking-wider text-[#4B5563]">
                SECURE
              </div>
            </div>
          </div>

          {/* Shopify SECURE */}
          <div className="flex h-9 sm:h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2 sm:px-2.5 shadow-2xs">
            <span className="flex h-5 w-4 sm:h-6 sm:w-5 items-center justify-center rounded bg-[#7AB55C] text-[10px] sm:text-[11px] font-black text-white">
              S
            </span>
            <div className="leading-none">
              <div className="text-[9px] sm:text-[10px] font-extrabold text-[#111827]">
                shopify
              </div>
              <div className="text-[7px] sm:text-[8px] font-bold tracking-wider text-[#4B5563]">
                SECURE
              </div>
            </div>
          </div>

          {/* MasterCard */}
          <div className="flex h-9 sm:h-10 items-center justify-center rounded-lg border border-[#1E3A8A]/20 bg-[#0F2460] px-2.5 shadow-2xs">
            <div className="flex items-center -space-x-1.5">
              <span className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-[#EB001B]/95" />
              <span className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-[#F79E1B]/95" />
            </div>
          </div>

          {/* VISA */}
          <div className="flex h-9 sm:h-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-2.5 sm:px-3 shadow-2xs">
            <span className="font-display text-xs sm:text-sm font-black italic tracking-tight text-[#1A1F71]">
              VISA
            </span>
          </div>

          {/* DISCOVER */}
          <div className="flex h-9 sm:h-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-2 sm:px-2.5 shadow-2xs">
            <span className="text-[8.5px] sm:text-[9px] font-black tracking-tight text-[#111827]">
              DISCOV<span className="text-[#F97316]">ER</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OfferLanding() {
  return (
    <section className="relative flex min-h-[calc(100svh-160px)] w-full items-center overflow-hidden bg-gradient-to-b from-[#F4FBF6] via-[#F2F7FF] to-[#EEF4FF] py-12 sm:py-16 lg:py-20">
      <LeafBackdropLeft />
      <LeafBackdropRight />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-8 text-center">
        <FadeInUp immediate>
          <p className="text-[0.68rem] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#394150]">
            Wellness For A Brighter You
          </p>
        </FadeInUp>

        <FadeInUp immediate delay={0.08}>
          <h1 className="mt-3 font-display text-[2rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#121826]">
            Get{" "}
            <span className="text-[#168A1E]">100 Pills Free</span>
            <br />
            On Every Order
          </h1>
        </FadeInUp>

        {/* 4 Responsive Trust Cards */}
        <StaggerContainer
          staggerDelay={0.07}
          className="mx-auto mt-7 sm:mt-9 grid max-w-4xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5"
        >
          {TRUST_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div
                  className={`flex h-full items-center justify-start gap-3 rounded-xl border px-4 py-3.5 shadow-[0_6px_18px_-10px_rgba(16,24,40,0.12)] transition-transform duration-300 hover:-translate-y-0.5 ${item.bgClass}`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.iconWrapClass}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <div className="text-left min-w-0">
                    <div className="font-display text-[0.94rem] font-bold leading-tight text-[#1A202C]">
                      {item.title}
                    </div>
                    <div className="text-[0.86rem] font-semibold leading-tight text-[#2D3748]">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Primary Buy Products CTA redirecting to staminexa.com */}
        <FadeInUp immediate delay={0.22}>
          <div className="mt-7 sm:mt-8 flex justify-center">
            <motion.a
              href={STAMINEXA_URL}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cta-shimmer group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#168A1E] to-[#117318] px-6 sm:px-8 py-3.5 sm:py-4 text-[0.98rem] sm:text-[1.02rem] font-bold text-white shadow-[0_14px_30px_-8px_rgba(22,138,30,0.5)] transition-all duration-300 hover:shadow-[0_20px_36px_-8px_rgba(22,138,30,0.62)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168A1E] focus-visible:ring-offset-2"
            >
              <span>Click here to Buy Products</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </FadeInUp>

        {/* Guaranteed SAFE Checkout Badges */}
        <FadeInUp immediate delay={0.3}>
          <SafeCheckoutBadges />
        </FadeInUp>
      </div>
    </section>
  );
}
