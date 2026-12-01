"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Check, Send } from "lucide-react";
import {
  formatKsh,
  membershipCategories,
  membershipTiers,
} from "@/lib/membership";
import type { MembershipCategoryKey } from "@/lib/membership";
import { buildWhatsAppUrl } from "@/lib/site";

interface MembershipShowcaseProps {
  compactPreview?: boolean;
}

export function MembershipShowcase({
  compactPreview = false,
}: MembershipShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    MembershipCategoryKey | "all"
  >("all");
  const reduce = useReducedMotion();

  const visibleCategories =
    selectedCategory === "all"
      ? membershipCategories
      : membershipCategories.filter((c) => c.key === selectedCategory);

  const generalWaUrl = buildWhatsAppUrl(
    "Hello Evanex Fitness Centre, I would like to enquire about membership rates and packages.",
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Membership categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              selectedCategory === "all"
                ? "bg-[#dc2626] text-white"
                : "border border-white/15 bg-[#121216] text-neutral-300 hover:border-white/30 hover:text-white"
            }`}
          >
            All Plans
          </button>
          {membershipCategories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                selectedCategory === cat.key
                  ? "bg-[#dc2626] text-white"
                  : "border border-white/15 bg-[#121216] text-neutral-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Single section-level WhatsApp CTA */}
        <a
          href={generalWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire about Evanex memberships on WhatsApp"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#facc15]/40 bg-[#facc15]/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#facc15] transition hover:bg-[#facc15] hover:text-[#09090b] md:self-auto"
        >
          <BadgeCheck className="h-4 w-4" aria-hidden="true" />
          <span>Membership Enquiry</span>
        </a>
      </div>

      {visibleCategories.map((categoryGroup) => {
        const tiers = membershipTiers.filter(
          (t) => t.category === categoryGroup.key,
        );
        const displayedTiers = compactPreview ? tiers.slice(0, 3) : tiers;
        const categoryWaUrl = buildWhatsAppUrl(categoryGroup.whatsappMessage);

        return (
          <section key={categoryGroup.key} className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-3xl uppercase tracking-wide text-white">
                  {categoryGroup.label}
                </h3>
                <p className="text-sm text-neutral-300">
                  {categoryGroup.description}
                </p>
              </div>
              <a
                href={categoryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${categoryGroup.label} memberships on WhatsApp`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#facc15] hover:underline"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enquire {categoryGroup.label}</span>
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedTiers.map((tier) => (
                <motion.div
                  key={tier.id}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                  className={`flex flex-col overflow-hidden rounded-2xl bg-[#121216] shadow-lg ${
                    tier.highlight
                      ? "border border-[#facc15]/60 ring-1 ring-[#facc15]/20"
                      : "border border-white/10"
                  }`}
                >
                  {/* Top crimson price + plan header tab */}
                  <div className="flex items-center justify-between gap-3 bg-[#dc2626] px-5 py-4 text-white">
                    <div>
                      <span className="block font-display text-3xl leading-none tabular-nums">
                        {formatKsh(tier.priceKsh)}
                      </span>
                      {tier.subtitle && (
                        <span className="mt-1 block text-[11px] font-medium uppercase tracking-wider text-white/90">
                          {tier.subtitle}
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="block font-display text-2xl tracking-wider">
                        {tier.title}
                      </span>
                      {tier.badge && (
                        <span className="mt-0.5 inline-block rounded bg-[#09090b] px-2 py-0.5 text-[10px] font-bold tracking-widest text-[#facc15]">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Crisp white detail body */}
                  <div className="flex-1 bg-white px-5 py-5 text-[#09090b]">
                    <ul className="space-y-3 text-sm text-neutral-700">
                      {tier.details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#dc2626] text-white">
                            <Check
                              className="h-3 w-3"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
