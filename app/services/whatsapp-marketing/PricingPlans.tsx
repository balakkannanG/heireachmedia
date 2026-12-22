"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { siWhatsapp } from "simple-icons";
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  Check,
  Crown,
  Gift,
  Layers3,
  Send,
  Sparkles,
} from "lucide-react";

type BillingCycle = "quarterly" | "yearly";

type PricingPlan = {
  name: string;
  audience: string;
  monthlyPrice: number;
  featuresHeading: string;
  features: string[];
  addOns?: string[];
};

const plans: PricingPlan[] = [

  {
    name: "Basic",
    audience: "Get started fast",
    monthlyPrice: 1500,
    featuresHeading: "All Free Forever features, plus:",
    features: [
      "Messaging speed: 40 messages/sec",
      "1 Owner + 5 FREE Agents included",
      "Smart Audience Segregation",
      "Broadcasting & Retargeting",
      "Smart Campaign Manager",
      "Template Message APIs",
      "Multi-Agent Live Chat",
      "Agent Transfer & Manager Monitoring",
      "AiSensy Marketplace Integrations",
      "Shopify & WooCommerce Integrations",
      "Shared Team Inbox",
      "Up to 10 Tags & 5 Custom Attributes",
      "Create 10 Contact Lists",
      "Create 2 Audience Segments",
      "Up to 1 GB cloud storage",
      "Click-to-WhatsApp Ads Manager",
    ],
    addOns: [
      "AI Chat Agent — ₹1,350/month, charged separately",
      "Chatbot Flows — ₹2,500/month, charged separately",
      "Team Members — ₹750/seat, charged separately",
    ],
  },
  {
    name: "Pro",
    audience: "Growth Marketer",
    monthlyPrice: 3200,
    featuresHeading: "All Basic features, plus:",
    features: [
      "Up to 100 Tags & 20 Custom Attributes",
      "Create 25 Contact Lists",
      "Create 10 Audience Segments",
      "Campaign Scheduler",
      "Campaign Click Tracking",
      "Campaign Budget & Analytics",
      "Project APIs",
      "Custom Agent Rules",
      "Carousel Template Click Tracking",
      "CSV Campaign Scheduler",
      "User Access Control",
      "Automatic Failed Message Retry",
      "Add Time Delay in Chatflow",
      "Add Timeout in Chatflow",
    ],
    addOns: [
      "AI Chat Agent — ₹1,350/month, charged separately",
      "Chatbot Flows — ₹2,500/month, charged separately",
      "Team Members — ₹750/seat, charged separately",
    ],
  },
  {
    name: "Premium",
    audience: "Expert Marketer",
    monthlyPrice: 9100,
    featuresHeading: "All Pro features, plus:",
    features: [
      "Priority Support",
      "Higher speed: 250 messages/sec",
      "1 Owner + 9 Agents included",
      "Number Masking",
      "250 Tags & 50 Attributes",
      "Create 100 Contact Lists",
      "Create 50 Audience Segments",
      "Download Reports",
      "Template TTL",
      "Turbo Onboarding",
      "1 Webhook",
      "Message Duplicate Contacts in CSV",
      "Multiple Meta-Ad Chatflow Trigger",
    ],
    addOns: [
      "AI Chat Agent — ₹1,350/month, charged separately",
      "Chatbot Flows — ₹2,500/month, charged separately",
      "Team Members — ₹750/seat, charged separately",
    ],
  },
];

const formatRupees = (amount: number) =>
  new Intl.NumberFormat("en-IN").format(amount);

function FeatureList({
  items,
  iconClassName = "text-[#25D366]",
}: {
  items: string[];
  iconClassName?: string;
}) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-gray-300">
          <Check
            aria-hidden="true"
            className={`mt-0.5 h-4 w-4 shrink-0 ${iconClassName}`}
            strokeWidth={3}
          />
          <span className="leading-5">{item}</span>
        </li>
      ))}
    </ul>
  );
}

const planIcons = {
  Basic: Send,
  Pro: ChartNoAxesColumnIncreasing,
  Premium: Crown,
};

const planColors = {
  Basic: {
    icon: "text-[#25D366] bg-[#25D366]/15 ring-[#25D366]/30",
    check: "text-[#25D366]",
  },
  Pro: {
    icon: "text-[#60a5fa] bg-[#0066ee]/25 ring-[#60a5fa]/40",
    check: "text-[#60a5fa]",
  },
  Premium: {
    icon: "text-amber-300 bg-amber-400/15 ring-amber-300/30",
    check: "text-amber-300",
  },
};

export default function PricingPlans() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("quarterly");
  const billingMonths = billingCycle === "quarterly" ? 3 : 12;
  const discount = billingCycle === "quarterly" ? 0.95 : 0.9;
  const savings = billingCycle === "quarterly" ? "5%" : "10%";

  return (
    <section className="relative isolate overflow-hidden border-t border-gray-800 bg-[#080d1a]/50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -left-40 -top-32 h-80 w-80 rounded-full bg-[#0066ee]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-36 top-40 h-80 w-80 rounded-full bg-[#25D366]/10 blur-[110px]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#101a2d]/90 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,211,102,0.12)]">
            <svg
              aria-label="WhatsApp"
              className="h-5 w-5 text-[#25D366]"
              role="img"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d={siWhatsapp.path} />
            </svg>
            WhatsApp Business API Pricing Plans
          </p>
          <h2 className="font-amazingSlab text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Find the right plan for{" "}
            <span className="bg-gradient-to-r from-[#25D366] via-[#38bdf8] to-[#0066ee] bg-clip-text text-transparent">
              your business
            </span>
          </h2>
          <p className="mt-4 text-gray-400">
            Quarterly / Yearly Subscription | Unlimited Users Plan
          </p>

          <div
            aria-label="Billing period"
            className="relative mt-7 inline-grid grid-cols-2 rounded-full border border-[#35415f] bg-[#111a2e] p-1.5 shadow-[0_0_25px_rgba(0,102,238,0.14)]"
            role="group"
          >
            {(["quarterly", "yearly"] as const).map((cycle) => (
              <button
                key={cycle}
                type="button"
                aria-pressed={billingCycle === cycle}
                onClick={() => setBillingCycle(cycle)}
                className={`relative flex items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold capitalize transition-colors duration-300 ${
                  billingCycle === cycle ? "text-white" : "text-gray-300 hover:text-white"
                }`}
              >
                {billingCycle === cycle && (
                  <motion.span
                    layoutId="billing-cycle-indicator"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-[#0066ee] to-[#25D366] shadow-[0_0_18px_rgba(0,102,238,0.35)]"
                  />
                )}
                <span className="relative z-10">{cycle}</span>
                <span
                  className={`relative z-10 ml-2 text-xs ${
                    billingCycle === cycle ? "text-white font-bold" : "text-[#25D366] font-bold"
                  }`}
                >
                  SAVE {cycle === "quarterly" ? "5%" : "10%"}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => {
            const isFree = plan.monthlyPrice === 0;
            const monthlyPrice = Math.round(plan.monthlyPrice * discount);
            const billedTotal = monthlyPrice * billingMonths;
            const isPopular = plan.name === "Pro";
            const PlanIcon = isFree
              ? Gift
              : planIcons[plan.name as keyof typeof planIcons];
            const colors = isFree
              ? { icon: "text-[#25D366] bg-[#25D366]/15 ring-[#25D366]/30", check: "text-[#25D366]" }
              : planColors[plan.name as keyof typeof planColors];

            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: plans.indexOf(plan) * 0.1 }}
                whileHover={{ y: -7, scale: 1.01 }}
                className={`relative flex h-full flex-col overflow-visible rounded-3xl border p-5 shadow-2xl backdrop-blur-xl transition-shadow duration-300 sm:p-6 ${
                  isPopular
                    ? "border-[#0066ee] bg-gradient-to-br from-[#142c66] via-[#141b43] to-[#112c36] shadow-[#0066ee]/20 hover:shadow-[#0066ee]/35"
                    : "border-[#536184]/60 bg-gradient-to-br from-[#17213a]/95 via-[#121a2e]/95 to-[#0d1728]/95 hover:border-[#25D366]/60 hover:shadow-[#25D366]/10"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-3xl opacity-70 ${
                    isPopular
                      ? "bg-[radial-gradient(ellipse_at_top_right,rgba(0,102,238,0.35),transparent_58%)]"
                      : "bg-[radial-gradient(ellipse_at_top_right,rgba(37,211,102,0.08),transparent_55%)]"
                  }`}
                />
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0066ee] to-[#25D366] px-4 py-1.5 text-xs font-bold uppercase text-white shadow-[0_0_20px_rgba(0,102,238,0.5)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                )}

                <div className="relative z-10">
                <header className="mb-5 flex min-h-16 items-center gap-3">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${colors.icon}`}>
                    <PlanIcon className="h-6 w-6" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-1 text-sm font-medium text-gray-300">
                    {plan.audience}
                    </p>
                  </div>
                </header>

                <div className="mb-4 min-h-[92px]">
                  {isFree ? (
                    <>
                      <p className="text-3xl font-bold text-white">₹0</p>
                      <p className="mt-1 text-sm text-gray-400">Forever</p>
                      <p className="mt-2 text-xs text-gray-500">
                        No card required
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="flex items-baseline gap-1 text-white">
                        <span className="text-3xl font-bold">
                          ₹{formatRupees(monthlyPrice)}
                        </span>
                        <span className="text-sm text-gray-400">/month</span>
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        ₹{formatRupees(billedTotal)} billed{" "}
                        {billingCycle === "quarterly" ? "quarterly" : "yearly"}
                        <span className="ml-2 inline-flex rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-2 py-0.5 font-semibold text-[#25D366]">
                          Save {savings}
                        </span>
                      </p>
                    </>
                  )}
                </div>

                <Link
                  href="https://wa.heireachmedia.com/"
                  className={`group mb-5 flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-center text-sm font-bold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${
                    isPopular
                      ? "border-transparent bg-gradient-to-r from-[#0066ee] to-[#25D366] text-white shadow-[0_0_20px_rgba(0,102,238,0.25)] hover:shadow-[0_0_28px_rgba(37,211,102,0.35)]"
                      : "border-gray-300/80 bg-transparent text-white hover:border-[#25D366] hover:bg-[#25D366]/10"
                  }`}
                >
                  Start for FREE
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                {!isFree && (
                  <div className="mb-5 rounded-2xl border border-[#506184]/50 bg-[#0b1325]/60 p-3.5">
                    <h4 className={`mb-2 flex items-center gap-2 text-xs font-bold tracking-wide ${colors.check}`}>
                      <Layers3 className="h-4 w-4" />
                      Per message rates
                    </h4>
                    <dl className="space-y-1 text-xs text-gray-300">
                      <div className="flex justify-between gap-2">
                        <dt>Marketing</dt>
                        <dd>₹1.09</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>Utility</dt>
                        <dd>₹0.145</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>Authentication</dt>
                        <dd>₹0.145</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>Service</dt>
                        <dd>₹0.145</dd>
                      </div>
                    </dl>
                    <p className="mt-2 rounded-lg border border-[#25D366]/20 bg-[#25D366]/10 px-2.5 py-2 text-xs text-[#71e99a]">
                      First 1,000 Service messages every month are FREE
                    </p>
                  </div>
                )}

                <div className="border-t border-gray-700/80 pt-4">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-400">
                    {plan.featuresHeading}
                  </h4>
                  <FeatureList items={plan.features} iconClassName={colors.check} />
                </div>

                {plan.addOns && (
                  <div className="mt-5 border-t border-gray-700/80 pt-4">
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-400">
                      Add-ons
                    </h4>
                    <FeatureList items={plan.addOns} iconClassName={colors.check} />
                  </div>
                )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
