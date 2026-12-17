import React from "react";
import { getFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection({
  faqs,
  dark = false,
}: {
  faqs: FaqItem[];
  dark?: boolean;
}) {
  if (!faqs.length) return null;

  const faqSchema = getFaqSchema(faqs);

  return (
    <section
      aria-labelledby="faq-heading"
      className={
        dark
          ? "mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 text-white"
          : "mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 text-[#32151D]"
      }
    >
      <JsonLd data={faqSchema} />
      <h2
        id="faq-heading"
        className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
      >
        Frequently Asked Questions
      </h2>
      <dl className="mt-6 space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.question}
            className={
              dark
                ? "rounded-2xl border border-[#39262B] bg-[#191316] p-5"
                : "rounded-2xl border border-[#DCC9B8] bg-[#FFF9F0] p-5"
            }
          >
            <dt className="font-display text-base font-bold sm:text-lg">
              {faq.question}
            </dt>
            <dd
              className={
                dark
                  ? "mt-2 text-sm leading-relaxed text-[#D7CDD0]"
                  : "mt-2 text-sm leading-relaxed text-[#765D5D]"
              }
            >
              {faq.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
