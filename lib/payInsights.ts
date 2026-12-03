// Hand-written, rate-specific editorial for the most-searched programmatic pay
// pages. The shared PayBreakdown template is mostly the same text with different
// numbers; these sections give each high-traffic page content that only makes
// sense at that rate (laws, thresholds, trade-offs), so it is not thin.
//
// Add a rate here only with content genuinely specific to it. Bump `updated`
// whenever a section changes: it drives the page's visible date, its JSON-LD
// dateModified and its sitemap lastmod.

import type { FaqItem } from "@/components/FaqSection"
import { calculatePaycheck, usd } from "@/lib/paycheckEngine"
import { PAY_PAGES_UPDATED } from "@/lib/payRates"

export type PayInsight = {
  updated: string
  heading: string
  paragraphs: string[]
  faqs: FaqItem[]
}

type Ctx = { annual: number; takeHome: number; marginalPct: number }

function takeHome(annual: number, stateRate?: number): number {
  return calculatePaycheck({
    annualGross: annual,
    filingStatus: "single",
    stateCode: stateRate ? "CA" : "TX",
    stateRate,
  }).takeHome
}

const HOURLY_INSIGHTS: Record<number, { updated: string; build: (c: Ctx) => Omit<PayInsight, "updated"> }> = {
  15: {
    updated: "2026-12-03",
    build: ({ takeHome }) => ({
      heading: "What $15 an hour means in 2026",
      paragraphs: [
        `$15 an hour became a national benchmark through the "Fight for $15" campaign, which began with fast-food strikes in New York City in 2012. At the time it was about double the federal minimum wage of $7.25, which has not changed since July 2009. In 2026, about a dozen states and Washington, D.C. have minimum wages at or above $15, including California, New York, Washington, Massachusetts, New Jersey, Illinois and Maryland. In those states $15 is close to the legal floor rather than a raise.`,
        `Full-time, $15 an hour is $31,200 a year. That is slightly below the 2025 federal poverty guideline of $32,150 for a family of four, and about twice the $15,650 guideline for a single person. A single filer keeps about ${usd(takeHome)} after federal tax and FICA, or ${usd(takeHome / 12)} a month, so on one income $15 an hour works much better for a single person than for a household.`,
        `Under the common rule of spending no more than 30% of gross income on rent, $15 an hour supports about $780 a month. The National Low Income Housing Coalition's 2025 "Out of Reach" report estimated that a full-time worker needs roughly $28 an hour to afford a modest one-bedroom at fair market rent nationally. At $15, most single earners need a roommate, a second income or a low-cost area to stay within that guideline.`,
      ],
      faqs: [
        {
          q: "Is $15 an hour the minimum wage?",
          a: "Not federally. The federal minimum wage is still $7.25 an hour. States and cities can set higher minimums, and in about a dozen states plus Washington, D.C. the 2026 minimum is $15 or more. In states that use the federal minimum, such as Texas and Pennsylvania, $15 is roughly double the legal floor.",
        },
      ],
    }),
  },
  20: {
    updated: "2026-12-03",
    build: ({ takeHome: net20 }) => {
      const net15 = takeHome(31200)
      return {
        heading: "What $20 an hour means in 2026",
        paragraphs: [
          `$20 an hour is $41,600 a year full-time, about 16% below the US median hourly wage of $23.80. It is a common starting rate for jobs that need a certificate or some experience rather than a degree, such as pharmacy technicians, customer service representatives and medical assistants.`,
          `It is also a legal minimum in one industry. Since April 2024, California has required fast-food chains with more than 60 locations nationwide to pay at least $20 an hour (AB 1228). That made $20 the first sector-wide minimum wage of its size in the US, and it is why many fast-food job listings in California start at that rate.`,
          `Moving from $15 to $20 an hour adds $10,400 a year before tax and about ${usd(net20 - net15)} after federal tax and FICA. At 30% of gross income, $20 an hour supports rent of about $1,040 a month. That is still well short of the roughly $28 an hour the National Low Income Housing Coalition estimates a one-bedroom requires nationally, but it is enough in many lower-cost metros in the South and Midwest.`,
        ],
        faqs: [
          {
            q: "Is $20 an hour good pay?",
            a: "It is below the US median hourly wage of $23.80 but about 2.8 times the $7.25 federal minimum. Whether it is enough depends mostly on rent. At 30% of gross income, $20 an hour supports about $1,040 a month, which is comfortable in many smaller cities and tight in high-cost metros such as New York, San Francisco or Boston.",
          },
        ],
      }
    },
  },
  25: {
    updated: "2026-12-03",
    build: () => ({
      heading: "What $25 an hour means in 2026",
      paragraphs: [
        `$25 an hour is $52,000 a year, a little above the middle of the US pay scale. The median hourly wage is $23.80, or about $49,500 a year full-time, so more than half of US workers earn less than $25 an hour.`,
        `This is also around the level where many jobs switch from hourly to salaried pay, which changes how overtime works. Under the Fair Labor Standards Act, salaried employees in qualifying professional, administrative or executive roles who earn at least $684 a week ($35,568 a year) can be exempt from overtime. A 2024 rule that would have raised that threshold was struck down by a federal court in November 2024. As a result, a $52,000 salary and $25 an hour are not always equal. If the job regularly runs to 45 hours a week, the hourly version pays about $9,750 more a year, because those five extra hours are paid at time-and-a-half ($37.50).`,
        `Without a degree, the skilled trades are the most common way to reach and pass this rate. Electricians and plumbers have national median wages of about $29.50–$30 an hour. Apprentices usually start at around half the journeyman rate and reach full pay after a four- to five-year apprenticeship.`,
      ],
      faqs: [
        {
          q: "Is a $52,000 salary the same as $25 an hour?",
          a: "Only if you work exactly 40 hours a week. Hourly workers get time-and-a-half for hours over 40, but many salaried workers earning above $35,568 a year are exempt from overtime. At 45 hours a week, $25 an hour with overtime comes to about $61,750 a year, against a flat $52,000 salary.",
        },
      ],
    }),
  },
  50: {
    updated: "2026-12-03",
    build: ({ takeHome: net, marginalPct }) => ({
      heading: "What $50 an hour means in 2026",
      paragraphs: [
        `$50 an hour is $104,000 a year full-time, a little over twice the US median wage. With two unpaid weeks off (2,000 hours) it is exactly $100,000. At this income a single filer's top federal bracket is ${marginalPct}%, and take-home pay is about ${usd(net)} in a state with no income tax, or about ${usd(takeHome(104000, 0.05))} with a 5% state income tax. Most employee jobs at this rate are salaried professional roles, such as financial analysts, engineers and management analysts.`,
        `$50 an hour is also a common freelance and contract rate, and it is not worth the same as a $104,000 salary. A 1099 contractor pays both halves of Social Security and Medicare (15.3% self-employment tax, against 7.65% for an employee), gets no paid holidays or vacation, and pays for their own health insurance and retirement contributions. In Bureau of Labor Statistics data on employer costs, benefits make up roughly 30% of total employee compensation.`,
        `A common rule of thumb is that a contract rate needs to be 1.25–1.5 times the hourly equivalent of a salary to match it. By that rule, $50 an hour on contract is roughly comparable to a $70,000–$83,000 salary with benefits. Few contractors bill a full 2,080 hours, either: at 1,500 billable hours a year, $50 an hour is $75,000 gross.`,
      ],
      faqs: [
        {
          q: "Is $50 an hour a six-figure salary?",
          a: "Yes. $50 an hour is $104,000 a year at 40 hours a week for 52 weeks, or exactly $100,000 over 2,000 hours. As a 1099 contractor it is worth less, because you pay the employer's share of FICA and cover your own benefits and unpaid time off.",
        },
      ],
    }),
  },
}

/** Rate-specific editorial for an hourly page, or undefined if the rate has none yet. */
export function hourlyInsight(rate: number, annual: number): PayInsight | undefined {
  const entry = HOURLY_INSIGHTS[rate]
  if (!entry) return undefined
  const r = calculatePaycheck({ annualGross: annual, filingStatus: "single", stateCode: "TX" })
  return {
    updated: entry.updated,
    ...entry.build({ annual, takeHome: r.takeHome, marginalPct: Math.round(r.marginalRate * 100) }),
  }
}

/** Last-updated date for an hourly page: its insight's date if it has one. */
export function hourlyUpdated(rate: number): string {
  return HOURLY_INSIGHTS[rate]?.updated ?? PAY_PAGES_UPDATED
}
