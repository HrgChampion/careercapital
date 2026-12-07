import Link from "next/link"
import { pageAlternates, articleSchema, breadcrumbSchema } from "@/lib/seo"
import RelatedLinks from "@/components/RelatedLinks"
import SiteFooter from "@/components/SiteFooter"
import FaqSection, { type FaqItem } from "../../components/FaqSection"
import ArticleMeta from "@/components/ArticleMeta"

const UPDATED = "2026-12-07"
const URL = "https://careerreturns.com/average-mba-salary"
const TITLE = "MBA Degree Salary 2026: $120K Median, $185K at Top Schools"
const DESCRIPTION =
  "What does an MBA degree pay? $120K US median starting salary (GMAC 2026), $175K–$185K at top schools, $190K in consulting. Bonuses, costs and ROI, cited."

const _articleSchema = articleSchema({
  title: TITLE,
  description: DESCRIPTION,
  url: URL,
  datePublished: "2026-03-09",
  dateModified: "2026-12-07", // literal: the sitemap reads this date from source
  namedAuthor: true,
})
const _breadcrumbSchema = breadcrumbSchema([{ name: "MBA Degree Salary 2026", url: URL }])

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates(URL, true),
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "CareerReturns", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
}

// ── Sources (numbered; cited inline as [n]) ─────────────────────────────────
const SOURCES = [
  { label: "GMAC, Corporate Recruiters Survey 2026 Report (Figure 25), fielded Jan–May 2026", href: "https://www.gmac.com/-/media/files/gmac/research/employment-outlook/2026-corporate-recruiters-survey/report.pdf" },
  { label: "Clear Admit, HBS MBA Class of 2026 Employment Report (Dec 2, 2026)", href: "https://www.clearadmit.com/2026/12/hbs-mba-class-of-2026-employment-report/" },
  { label: "Chicago Booth, Class of 2026 Full-Time MBA Employment Report", href: "https://www.chicagobooth.edu/employmentreport/full-time-mba" },
  { label: "Wharton MBA Career Management, 2025 Career Report (Class of 2025)", href: "https://statistics.mbacareers.wharton.upenn.edu/wp-content/uploads/2025/12/2025-Career-Report.pdf" },
  { label: "Poets&Quants, Stanford GSB Class of 2025 employment (Dec 16, 2025)", href: "https://poetsandquants.com/2025/12/16/stanford-mba-jobs-gsbers-total-pay-declines-for-a-2nd-straight-year/" },
  { label: "Poets&Quants, The M7 by the numbers: 2026 (Aug 11, 2026)", href: "https://poetsandquants.com/2026/08/11/the-m7-by-the-numbers-2026-mba-hiring-rebounds-pay-holds-strong/" },
  { label: "Poets&Quants, Yale SOM Class of 2026 jobs (Dec 3, 2026)", href: "https://poetsandquants.com/2026/12/03/2026-mba-jobs-yale-soms-offers-rebound-after-3-years-of-decline/" },
  { label: "Clear Admit, Michigan Ross Employment Report: MBA Class of 2025", href: "https://www.clearadmit.com/2025/12/michigan-ross-employment-report-mba-class-of-2025/" },
  { label: "Texas McCombs, Full-Time MBA Employment Report 2025–26 (Class of 2025)", href: "https://go.mccombs.utexas.edu/rs/503-KLY-263/images/FT%20MBA%20Employment%20Report%202025-26.pdf" },
  { label: "Indiana Kelley, Full-Time MBA employment statistics (Class of 2025, Full-Time + Flex)", href: "https://kelley.iu.edu/programs/full-time-mba/careers/statistics.html" },
  { label: "GMAC, Consulting salaries for MBA & master's grads (2026), citing Management Consulted", href: "https://www.gmac.com/resources/learners/business-careers/employers-salaries/consulting-salaries" },
  { label: "Harvard Business School, MBA Annual Cost of Attendance 2026–27", href: "https://www.hbs.edu/mba/financial-aid/tuition-assistance/cost-of-attendance" },
  { label: "GMAC, How much does the Wharton MBA cost in 2026?", href: "https://www.gmac.com/resources/learners/how-to-apply/scholarships-financing/wharton-mba-cost" },
  { label: "U.S. Bureau of Labor Statistics, CPS Table 37b: median weekly earnings by educational attainment, 2025", href: "https://www.bls.gov/cps/cpsaat37b.htm" },
]

function Cite({ n }: { n: number }) {
  return (
    <a href={`#source-${n}`} className="text-violet-400 hover:text-violet-300 text-[0.7em] align-super ml-0.5">
      [{n}]
    </a>
  )
}

// ── Data ─────────────────────────────────────────────────────────────────────
const bySchool = [
  { tier: "M7 / top 10", school: "Harvard Business School", median: "$185,000", cls: "2026", src: 2 },
  { tier: "M7 / top 10", school: "Stanford GSB", median: "$185,000", cls: "2025", src: 5 },
  { tier: "M7 / top 10", school: "Wharton", median: "$185,000", cls: "2025", src: 4 },
  { tier: "M7 / top 10", school: "Chicago Booth", median: "$175,000", cls: "2026", src: 3 },
  { tier: "M7 / top 10", school: "Columbia, Kellogg, MIT Sloan", median: "$175,000", cls: "2025", src: 6 },
  { tier: "Top 15", school: "Yale SOM", median: "$175,000", cls: "2026", src: 7 },
  { tier: "Top 15", school: "Michigan Ross", median: "$170,000", cls: "2025", src: 8 },
  { tier: "Top 20", school: "Texas McCombs", median: "$150,000", cls: "2025", src: 9 },
  { tier: "Top 25–30", school: "Indiana Kelley", median: "$133,100", cls: "2025", src: 10 },
  { tier: "All US MBA hires", school: "Employer projection (GMAC)", median: "$120,000", cls: "2026", src: 1 },
]

const byIndustry = [
  { industry: "Consulting", booth: "$190,000", boothShare: "32.1%", hbs: "$190,000", wharton: "$190,000" },
  { industry: "Financial services (all)", booth: "$175,000", boothShare: "36.5%", hbs: "$185,000", wharton: "$175,000" },
  { industry: "Investment banking", booth: "$175,000", boothShare: "8.8%", hbs: "—", wharton: "—" },
  { industry: "Private equity", booth: "$172,500", boothShare: "6.4%", hbs: "—", wharton: "—" },
  { industry: "Technology", booth: "$169,100", boothShare: "19.8%", hbs: "$185,000", wharton: "$164,250" },
  { industry: "Manufacturing", booth: "—", boothShare: "—", hbs: "$165,000", wharton: "—" },
  { industry: "Health care", booth: "$156,000", boothShare: "3.8%", hbs: "$156,000", wharton: "—" },
  { industry: "Consumer products", booth: "$125,500", boothShare: "1.4%", hbs: "—", wharton: "—" },
  { industry: "Nonprofit / government", booth: "—", boothShare: "—", hbs: "$130,000", wharton: "—" },
]

const byRole = [
  { role: "Consultant (strategy / management)", median: "$190,000", share: "32.7%" },
  { role: "Finance (all finance functions)", median: "$175,000", share: "36.9%" },
  { role: "Investment banking associate", median: "$175,000", share: "16.8%" },
  { role: "Private equity investor", median: "$175,000", share: "5.8%" },
  { role: "Product manager (tech)", median: "$169,100", share: "9.2%" },
  { role: "General management", median: "$165,000", share: "7.8%" },
]

const baseVsBonus = [
  { path: "MBB consulting (McKinsey, BCG, Bain)", base: "$190,000–$192,000", signing: "$30,000", bonus: "Up to $40,000 (McKinsey) – $63,000 (Bain)", total: "$262,000–$285,000 max", src: 11 },
  { path: "Investment banking (Booth hires)", base: "$175,000", signing: "$60,000 median", bonus: "Discretionary year-end bonus (not reported by schools)", total: "Varies widely with bonus", src: 3 },
  { path: "Technology (Booth hires)", base: "$169,100", signing: "Often paid", bonus: "Equity (RSUs) — not in school reports", total: "Depends on stock grants", src: 3 },
  { path: "HBS Class of 2026, all industries", base: "$185,000", signing: "$30,000 median (57% received one)", bonus: "Varies by industry", total: "—", src: 2 },
]

const byRegion = [
  { region: "Mid-Atlantic", median: "$190,000" },
  { region: "Midwest", median: "$190,000" },
  { region: "South", median: "$190,000" },
  { region: "Northeast", median: "$185,000" },
  { region: "Southwest", median: "$177,500" },
  { region: "West", median: "$175,000" },
  { region: "Outside the US", median: "$135,000" },
]

const byDegree = [
  { degree: "MBA", median: "$120,000" },
  { degree: "Experienced hire, direct from industry", median: "$107,500" },
  { degree: "Business master's (non-MBA)", median: "$82,500" },
  { degree: "Bachelor's", median: "$72,000" },
]

// CareerReturns estimates (not school-reported): post-MBA trajectory by years since graduation.
const byExperience = [
  { stage: "Years 1–2", title: "Associate / consultant / manager", consulting: "$190K–$230K", finance: "$175K–$350K", tech: "$170K–$220K", general: "$130K–$165K" },
  { stage: "Years 3–5", title: "Engagement manager / VP / senior manager", consulting: "$250K–$400K", finance: "$300K–$600K", tech: "$220K–$380K", general: "$155K–$210K" },
  { stage: "Years 6–9", title: "Principal / director / ED", consulting: "$400K–$750K", finance: "$450K–$1M+", tech: "$280K–$600K", general: "$185K–$280K" },
  { stage: "Year 10+", title: "Partner / MD / VP / C-suite", consulting: "$700K–$2M+", finance: "$700K–$2M+", tech: "$350K–$800K", general: "$220K–$400K" },
]

// Pre-tax illustration computed with the same 6% discount rate as the MBA ROI calculator.
// Base case: $100K pre-MBA salary growing 3%/yr; $90K/yr tuition & fees; 2 years out of work;
// $185K post-MBA base + $30K signing bonus growing 5%/yr; NPV over 10 working years after graduation.
const scenarios = [
  { label: "Base case: $185K + $30K signing, 5% raises", npv: "+$378K", irr: "21%", be: "~4 years" },
  { label: "Slower raises after the MBA (3% a year)", npv: "+$258K", irr: "18%", be: "~4.3 years" },
  { label: "Faster raises after the MBA (7% a year)", npv: "+$510K", irr: "25%", be: "~3.8 years" },
  { label: "50% tuition scholarship", npv: "+$460K", irr: "29%", be: "~3.1 years" },
  { label: "Higher pre-MBA salary ($130K)", npv: "+$86K", irr: "10%", be: "~6.6 years" },
  { label: "Post-MBA salary of $150K, no signing bonus", npv: "+$71K", irr: "9%", be: "~6.7 years" },
  { label: "Post-MBA salary of $120K (US median)", npv: "−$171K", irr: "negative", be: "Not within 10 years" },
]

// Same model and assumptions as `scenarios`, over a common 12-year window from today, compared with
// staying in a $100K job with 3% raises. Part-time rows assume 3 years of study at $40K/yr while working.
const alternatives = [
  { option: "Stay in your current job", outlay: "Nothing", npv: "$0 (baseline)", irr: "—" },
  { option: "Full-time MBA → $185K job + $30K signing bonus", outlay: "≈ $383K tuition and lost pay", npv: "+$378K", irr: "21%" },
  { option: "Full-time MBA → $150K job", outlay: "≈ $383K tuition and lost pay", npv: "+$71K", irr: "9%" },
  { option: "Part-time or online MBA, self-funded, 20% raise after", outlay: "$120K tuition, salary kept", npv: "+$64K", irr: "15%" },
  { option: "Part-time or online MBA, self-funded, 10% raise after", outlay: "$120K tuition, salary kept", npv: "−$8K", irr: "5%" },
  { option: "Part-time or online MBA, employer pays tuition, 20% raise", outlay: "None", npv: "+$171K", irr: "n/a (no outlay)" },
]

const faqItems: FaqItem[] = [
  { q: "What is the salary for an MBA degree in 2026?", a: "US employers project a median starting salary of $120,000 for MBA graduates in 2026, according to GMAC's 2026 Corporate Recruiters Survey. At top business schools the median base salary is much higher: $185,000 at Harvard Business School (Class of 2026) and $175,000 at Chicago Booth (Class of 2026). Signing bonuses, typically $30,000 at top programs, are paid on top of base salary." },
  { q: "How much do MBA graduates make in their first year?", a: "First-year pay is base salary plus any signing and performance bonus. At HBS, 57% of the Class of 2026 received a signing bonus, with a median of $30,000, on a $185,000 median base. MBB consulting firms pay about $190,000–$192,000 base, a $30,000 signing bonus and a performance bonus of up to $40,000–$63,000, so first-year pay can reach $262,000–$285,000." },
  { q: "Which MBA jobs pay the most?", a: "Consulting pays the highest median base salary at most top schools: $190,000 at HBS, Booth and Wharton. Finance roles have similar or slightly lower medians ($175,000–$185,000) but larger bonuses; investment banking hires from Booth received a $60,000 median sign-on bonus. Private equity, hedge funds and senior finance roles pay the most over time, mainly through bonuses and carried interest that school reports do not include." },
  { q: "How much more does an MBA earn than a bachelor's degree?", a: "GMAC's 2026 survey projects a $120,000 median starting salary for MBA hires, against $72,000 for new bachelor's graduates and $107,500 for experienced hires recruited directly from industry. Across all fields, BLS data show full-time workers with a master's degree earned a median of $1,876 a week in 2025, about $97,500 a year, versus $1,578 a week (about $82,000) with only a bachelor's degree." },
  { q: "How much does an MBA degree cost?", a: "Tuition at top full-time programs is about $85,000–$88,000 a year: $84,760 at HBS and $87,970 at Wharton for 2026–27. HBS's total cost of attendance for a single student is $130,318 for the nine-month year. The largest cost is usually two years of salary you give up while studying, which for someone earning $100,000 is about $200,000 before tax." },
  { q: "How long does it take for an MBA to pay off?", a: "In a pre-tax illustration with a $100,000 pre-MBA salary, $90,000 a year in tuition and a $185,000 post-MBA salary plus a $30,000 signing bonus, the MBA breaks even about 4 years after graduation, with a 10-year NPV of about $378,000 at a 6% discount rate. If the post-MBA salary is $120,000, the US median, the investment does not pay back within 10 years. Your result depends on your own salary, tuition and career path, which is what the MBA ROI calculator models." },
  { q: "Does the school you attend affect MBA salary?", a: "Yes, mainly through access to high-paying recruiters. Median base salaries range from $185,000 at HBS, Stanford and Wharton to $170,000 at Michigan Ross, $150,000 at Texas McCombs and $133,100 at Indiana Kelley (Class of 2025). Within the same industry the gap is smaller: Kelley's consulting hires had a $175,000 median, close to the $190,000 at M7 schools." },
  { q: "Does location affect post-MBA salary?", a: "Somewhat, but less than industry. Wharton's Class of 2025 reported US median base salaries from $175,000 in the West to $190,000 in the Mid-Atlantic, Midwest and South, while graduates who took jobs outside the US had a $135,000 median. High-cost cities such as New York and San Francisco pay more in dollars, but rent and taxes take a larger share." },
  { q: "Is a part-time or online MBA a better value than a full-time MBA?", a: "It depends on how much the degree changes your salary. A full-time MBA costs far more, mostly in lost earnings, but it gives access to on-campus recruiting for the highest-paying jobs. In our illustration, a full-time MBA that leads to a $185,000 job returns about 21% a year, while a self-funded part-time MBA that brings a 20% raise returns about 15%. If your employer pays tuition, the part-time route is almost always the better financial deal." },
  { q: "Do online MBA graduates earn as much as full-time MBA graduates?", a: "There is no standard, comparable salary data for online MBAs. Most online students keep working for their current employer, so programs rarely report post-degree starting salaries the way full-time programs do. The advantage of an online MBA is financial: you avoid two years of lost earnings, which is usually the largest cost of a full-time MBA." },
]

export default function AverageMbaSalaryPage() {
  const th = "pb-3 pr-4 font-medium"
  const td = "py-3 pr-4"
  return (
    <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-50 left-1/2 -translate-x-1/2 w-200 h-200 bg-violet-600/12 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-12 sm:space-y-16">

        <header className="space-y-5">
          <p className="text-xs font-medium text-violet-400 uppercase tracking-widest">CareerReturns · MBA Salary Data</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Salary for an MBA Degree (2026):<br />
            <span className="text-slate-400">What MBA Graduates Earn in the US</span>
          </h1>
          <ArticleMeta updated={UPDATED} byline="author" />

          <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 px-5 py-4 space-y-1.5">
            <p className="text-xs font-medium text-violet-400 uppercase tracking-widest">Quick answer</p>
            <p className="text-white font-semibold text-sm">
              The median starting salary for an MBA degree in the US is <strong>$120,000</strong> in 2026, and
              <strong> $175,000–$185,000</strong> at top business schools.
            </p>
            <p className="text-slate-400 text-xs leading-relaxed">
              The $120,000 figure is US employers&apos; projection for all MBA hires.<Cite n={1} /> Graduates of top
              programs earn more: Harvard Business School&apos;s Class of 2026 reported a $185,000 median base
              salary<Cite n={2} /> and Chicago Booth&apos;s $175,000.<Cite n={3} /> Consulting pays the most at
              most top schools, at a $190,000 median base, and a signing bonus of about $30,000 is common on top.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "US median, all MBA hires (2026)", value: "$120K" },
              { label: "HBS median base (Class of 2026)", value: "$185K" },
              { label: "Consulting median base", value: "$190K" },
              { label: "Typical signing bonus", value: "$30K" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                <p className="text-violet-400 font-semibold text-base">{value}</p>
                <p className="text-slate-500 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>

          <p className="text-slate-400 text-base leading-relaxed">
            Those headline numbers hide a wide spread. Post-MBA salary in the US depends on five things: the school
            you attend, the industry and role you enter, where you work, how much of your pay comes as bonus rather
            than base, and how fast your salary grows after graduation. Whether you are looking up the starting
            salary in MBA jobs or deciding between a full-time and part-time program, this guide breaks down each one using the latest school
            employment reports and employer surveys, then shows how tuition, lost earnings and the alternatives to
            a full-time MBA decide whether the higher salary actually pays off.
          </p>
        </header>

        <nav className="bg-white/5 border border-white/10 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Jump to</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
            {[
              ["#by-school", "By school tier"],
              ["#by-industry", "By industry"],
              ["#by-role", "By role"],
              ["#base-vs-bonus", "Base vs. bonus"],
              ["#by-experience", "By experience"],
              ["#by-location", "By location"],
              ["#cost-and-payoff", "Cost & payoff"],
              ["#alternatives", "Alternatives"],
              ["#vs-other-degrees", "vs. other degrees"],
              ["#sources", "Sources"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="text-violet-400 hover:text-violet-300 transition-colors">{label}</a>
            ))}
          </div>
        </nav>

        {/* ── By school tier ── */}
        <section id="by-school" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">MBA Degree Salary by School Tier</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            School tier matters mostly because it controls access to the highest-paying recruiters. Elite consulting
            firms and investment banks hire heavily from a small group of programs, which lifts those schools&apos;
            medians. The table shows the median base salary each school reported for its most recent graduating
            class.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="text-left text-xs text-slate-500 pb-3">Median base salary of full-time MBA graduates, most recent class reported</caption>
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Tier</th>
                  <th className={th}>School</th>
                  <th className={th}>Median base</th>
                  <th className="pb-3 font-medium">Class</th>
                </tr>
              </thead>
              <tbody>
                {bySchool.map((r) => (
                  <tr key={r.school} className="border-b border-white/5">
                    <td className={`${td} text-slate-400 text-xs`}>{r.tier}</td>
                    <td className={`${td} text-white`}>{r.school}</td>
                    <td className={`${td} text-violet-300 font-medium`}>{r.median}<Cite n={r.src} /></td>
                    <td className="py-3 text-slate-400">{r.cls}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            The median of the seven M7 schools&apos; medians is $175,000. The drop-off below the top 15 is steep in
            the overall figures but much smaller within the same industry. Indiana Kelley&apos;s consulting hires,
            for example, reported a $175,000 median base,<Cite n={10} /> against $190,000 at the top schools. In
            other words, the school changes which jobs you can get more than what a given job pays. See{" "}
            <Link href="/mba-salary-by-school" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">MBA salary by school</Link>{" "}
            for the full list.
          </p>
        </section>

        {/* ── By industry ── */}
        <section id="by-industry" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">MBA Salary by Industry</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Industry explains more of the difference in MBA pay than any other factor. Consulting firms pay the
            highest median base salary at every top school that reports it, and they hire about a fifth to a third
            of each class. Health care, consumer products and the nonprofit sector pay noticeably less.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="text-left text-xs text-slate-500 pb-3">Median base salary by industry. Booth and HBS: Class of 2026. Wharton: Class of 2025.</caption>
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Industry</th>
                  <th className={th}>Booth<Cite n={3} /></th>
                  <th className={th}>Booth share of hires</th>
                  <th className={th}>HBS<Cite n={2} /></th>
                  <th className="pb-3 font-medium">Wharton<Cite n={4} /></th>
                </tr>
              </thead>
              <tbody>
                {byIndustry.map((r) => (
                  <tr key={r.industry} className="border-b border-white/5">
                    <td className={`${td} text-white`}>{r.industry}</td>
                    <td className={`${td} text-violet-300 font-medium`}>{r.booth}</td>
                    <td className={`${td} text-slate-400`}>{r.boothShare}</td>
                    <td className={`${td} text-slate-300`}>{r.hbs}</td>
                    <td className="py-3 text-slate-300">{r.wharton}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Two patterns stand out. First, tech pay varies more by school than consulting pay does: $185,000 at
            HBS but $164,250 at Wharton, partly because school reports count base salary only and leave out stock
            grants, which make up a large share of tech pay. Second, finance medians look similar to other
            industries on base salary alone, but finance hires get much larger bonuses, as the next sections show.
          </p>
        </section>

        {/* ── By role ── */}
        <section id="by-role" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">MBA Salary by Role</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Job function is a slightly different cut from industry: a product manager at a bank and one at a
            software company share a function but not an industry. Booth reports both. By function, its Class of
            2026 earned:<Cite n={3} />
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Role / function</th>
                  <th className={th}>Median base</th>
                  <th className="pb-3 font-medium">Share of hires</th>
                </tr>
              </thead>
              <tbody>
                {byRole.map((r) => (
                  <tr key={r.role} className="border-b border-white/5">
                    <td className={`${td} text-white`}>{r.role}</td>
                    <td className={`${td} text-violet-300 font-medium`}>{r.median}</td>
                    <td className="py-3 text-slate-400">{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            The spread between the highest- and lowest-paid common roles is about $25,000 in base salary. The
            bigger gaps appear later in a career and in bonuses, which is why base salary alone understates the
            difference between paths.
          </p>
        </section>

        {/* ── Base vs bonus ── */}
        <section id="base-vs-bonus" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">Base Salary vs. Bonuses</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Most MBA salary figures, including every school median above, are base salary only. First-year pay
            also includes a one-time signing bonus and, in many roles, a performance or year-end bonus. In tech,
            stock grants (RSUs) can add as much again over time. None of these appear in school medians, so
            compare offers on total pay.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Path</th>
                  <th className={th}>Base</th>
                  <th className={th}>Signing bonus</th>
                  <th className={th}>Annual bonus / equity</th>
                  <th className="pb-3 font-medium">First-year total</th>
                </tr>
              </thead>
              <tbody>
                {baseVsBonus.map((r) => (
                  <tr key={r.path} className="border-b border-white/5 align-top">
                    <td className={`${td} text-white`}>{r.path}<Cite n={r.src} /></td>
                    <td className={`${td} text-violet-300 font-medium`}>{r.base}</td>
                    <td className={`${td} text-slate-300`}>{r.signing}</td>
                    <td className={`${td} text-slate-400 text-xs`}>{r.bonus}</td>
                    <td className="py-3 text-slate-300">{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            A signing bonus is common at top programs: 57% of HBS&apos;s Class of 2026 and 63% of Booth&apos;s
            accepted offers included one, at a $30,000 median.<Cite n={2} /><Cite n={3} /> Investment banking pays
            the largest sign-on bonuses, a $60,000 median for Booth hires, and its discretionary year-end bonus
            can be a large share of base. Because that bonus varies year to year and schools don&apos;t report it,
            treat it as upside rather than guaranteed pay. For bank-by-bank figures, see{" "}
            <Link href="/mba-investment-banking-salary" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">MBA investment banking salary</Link>.
          </p>
        </section>

        {/* ── By experience ── */}
        <section id="by-experience" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">MBA Salary by Experience</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Experience affects MBA pay in two ways. Before the degree, it sets your starting point: the median
            Wharton student enrolls with five years of work experience,<Cite n={4} /> and employers still pay new
            MBA graduates more than experienced hires recruited straight from industry ($120,000 versus $107,500
            projected for 2026).<Cite n={1} /> After the degree, experience is where the real divergence happens.
            Starting salaries across top roles sit within about $25,000 of each other; ten years later the gap
            between paths can be several hundred thousand dollars.
          </p>
          <div className="space-y-3">
            {byExperience.map((r) => (
              <div key={r.stage} className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-3">
                <div>
                  <p className="text-white font-semibold text-sm">{r.stage} after the MBA</p>
                  <p className="text-slate-500 text-xs mt-0.5">Typical title: {r.title}</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div><p className="text-slate-500 mb-0.5">Consulting</p><p className="text-violet-300">{r.consulting}</p></div>
                  <div><p className="text-slate-500 mb-0.5">Finance</p><p className="text-slate-300">{r.finance}</p></div>
                  <div><p className="text-slate-500 mb-0.5">Tech</p><p className="text-slate-300">{r.tech}</p></div>
                  <div><p className="text-slate-500 mb-0.5">General mgmt</p><p className="text-slate-300">{r.general}</p></div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-xs leading-relaxed">
            Total compensation ranges after year 2 are CareerReturns estimates from industry compensation reports
            and alumni data, not school-reported figures; schools report starting pay only. Individual outcomes
            vary widely. For more detail, see{" "}
            <Link href="/average-mba-salary-after-5-years" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">MBA salary after 5 and 10 years</Link>.
          </p>
        </section>

        {/* ── Cost & payoff ── */}
        <section id="cost-and-payoff" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">Does the Salary Pay Off? Tuition, Lost Earnings and Growth</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            A higher salary is only half the calculation. A full-time MBA has three costs: tuition, two years of
            salary you give up while studying, and the time it takes for the higher pay to make up the difference.
          </p>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { h: "Tuition", v: "$84,760–$87,970 / yr", d: "HBS and Wharton, 2026–27. HBS's total single-student budget is $130,318 for the nine-month year.", c: [12, 13] },
              { h: "Lost earnings", v: "≈ 2 × your salary", d: "Usually the largest cost. On a $100K salary, about $200K before tax over two years.", c: [] },
              { h: "Salary growth", v: "Drives the payoff", d: "How fast post-MBA pay grows compared with the pay you would have earned matters more than the starting gap.", c: [] },
            ].map((b) => (
              <div key={b.h} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-widest">{b.h}</p>
                <p className="text-white font-semibold">{b.v}{b.c.map((n) => <Cite key={n} n={n} />)}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            To see how these interact, take one example. A professional earning $100,000 (with 3% annual raises)
            spends two years in a full-time program paying $90,000 a year in tuition and fees. Living costs are
            left out because you would pay rent and groceries either way. That is about $383,000 of tuition and
            lost pay. They then take a $185,000 job with a $30,000 signing bonus. Here is how the result changes
            when one assumption moves, measured over the first 10 years after graduation at a 6% discount rate:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Scenario</th>
                  <th className={th}>10-year NPV</th>
                  <th className={th}>IRR</th>
                  <th className="pb-3 font-medium">Break-even after graduating</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s) => (
                  <tr key={s.label} className="border-b border-white/5">
                    <td className={`${td} text-white`}>{s.label}</td>
                    <td className={`${td} font-medium ${s.npv.startsWith("−") ? "text-red-400" : "text-emerald-400"}`}>{s.npv}</td>
                    <td className={`${td} text-slate-300`}>{s.irr}</td>
                    <td className="py-3 text-slate-300">{s.be}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-xs leading-relaxed">
            Illustrative, pre-tax figures. Unless a row says otherwise: $100K pre-MBA salary growing 3% a year,
            $90K a year in tuition and fees for two years, post-MBA salary growing 5% a year, no loan interest.
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Three lessons follow. The salary you land matters most: at the $120,000 US median, this MBA does not
            pay back within 10 years, while at $185,000 it returns about 21% a year. A higher pre-MBA salary
            sharply weakens the case, because you give up more and gain less. And a scholarship helps, but less
            than most people expect, because tuition is only part of the cost.
          </p>

          <div className="rounded-2xl bg-linear-to-br from-violet-950/60 to-indigo-950/50 border border-violet-500/25 p-6 sm:p-8 space-y-4">
            <p className="text-xs font-medium text-violet-400 uppercase tracking-widest">Run your own numbers</p>
            <h3 className="text-xl font-semibold tracking-tight">Model your MBA with the free MBA ROI Calculator</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Your salary, target industry, tuition, scholarship and loans will differ from the example above. The
              free CareerReturns MBA ROI Calculator takes your inputs and returns your NPV, IRR and break-even year.
              It includes loan repayment, so you can see whether the salary you are targeting justifies the cost
              of the program you are considering.
            </p>
            <Link
              href="/mba-roi-calculator"
              className="inline-block bg-linear-to-r from-violet-600 to-purple-600 hover:opacity-90 transition-all px-6 py-3 rounded-xl font-medium text-white text-sm"
            >
              Open the MBA ROI Calculator →
            </Link>
          </div>
        </section>

        {/* ── Alternatives ── */}
        <section id="alternatives" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">Career Alternatives: Full-Time MBA vs. Part-Time, Online or Staying Put</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            The real question is not whether an MBA raises your salary, but whether it beats your next-best
            option. For most people that means staying in their job, or earning a part-time, online or executive
            MBA while they keep working. Part-time routes avoid the largest cost of a full-time MBA, two years of
            lost pay, but give less access to on-campus recruiting for the highest-paying jobs, so the raise
            afterwards is usually smaller.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="text-left text-xs text-slate-500 pb-3">12-year NPV compared with staying in a $100K job (3% raises), 6% discount rate, pre-tax</caption>
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Option</th>
                  <th className={th}>What you give up</th>
                  <th className={th}>12-year NPV</th>
                  <th className="pb-3 font-medium">IRR</th>
                </tr>
              </thead>
              <tbody>
                {alternatives.map((a) => (
                  <tr key={a.option} className="border-b border-white/5">
                    <td className={`${td} text-white`}>{a.option}</td>
                    <td className={`${td} text-slate-400 text-xs`}>{a.outlay}</td>
                    <td className={`${td} font-medium ${a.npv.startsWith("−") ? "text-red-400" : a.npv.startsWith("+") ? "text-emerald-400" : "text-slate-300"}`}>{a.npv}</td>
                    <td className="py-3 text-slate-300">{a.irr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-xs leading-relaxed">
            Illustrative. Part-time and online rows assume three years of study at $40K a year in tuition while
            keeping your salary, then a 10% or 20% raise and 4% annual growth. Full-time rows use the assumptions
            in the table above.
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">
            A full-time MBA has the highest potential return, but only if it moves you into a much better-paid
            job. Land a $150,000 role instead of $185,000 and its value falls by more than three-quarters. A
            part-time or online MBA risks far less money but also has less upside, and it only pays if your
            employer actually rewards the degree. Employer sponsorship changes the calculation completely: with
            no tuition and no lost pay, almost any raise is a gain, though most sponsors require you to stay for a
            set period or repay the tuition. Compare these routes in more detail in{" "}
            <Link href="/mba-roi-online-vs-full-time" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">online vs. full-time MBA ROI</Link>,{" "}
            <Link href="/part-time-mba-roi" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">part-time MBA ROI</Link> and{" "}
            <Link href="/employer-sponsored-mba-roi" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">employer-sponsored MBA ROI</Link>,
            or enter each option&apos;s tuition and expected salary in the{" "}
            <Link href="/mba-roi-calculator" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">MBA ROI calculator</Link>{" "}
            and compare their NPV, IRR and break-even side by side.
          </p>
        </section>

        {/* ── Location ── */}
        <section id="by-location" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">Post-MBA Salary by Location</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Location shifts MBA pay less than industry does. Wharton&apos;s Class of 2025 reported median base
            salaries within a $15,000 band across US regions, from $175,000 in the West to $190,000 in the
            Mid-Atlantic, Midwest and South.<Cite n={4} /> The big gap is between the US and everywhere else: Wharton
            graduates who took jobs abroad reported a $135,000 median.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {byRegion.map((r) => (
              <div key={r.region} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-slate-400 text-xs">{r.region}</p>
                <p className="text-white font-semibold mt-1">{r.median}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            The regional medians are close because the employers paying the most, consulting firms and banks,
            largely use one national pay scale for MBA hires across their US offices. What differs by city is what
            that salary buys. A $190,000 salary in New York or San Francisco goes much less far after rent and
            state income tax (plus city tax in New York) than the same salary in Dallas or Chicago. Compare the
            two with the{" "}
            <Link href="/cost-of-living-calculator" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">cost of living calculator</Link>.
          </p>
        </section>

        {/* ── vs other degrees ── */}
        <section id="vs-other-degrees" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">MBA Salary vs. Other Degrees</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Employers expect to pay MBA graduates more than any other group of new hires they surveyed. GMAC&apos;s
            projected 2026 US median starting salaries:<Cite n={1} />
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-left">
                  <th className={th}>Type of hire</th>
                  <th className="pb-3 font-medium">Median starting salary (2026)</th>
                </tr>
              </thead>
              <tbody>
                {byDegree.map((r) => (
                  <tr key={r.degree} className="border-b border-white/5">
                    <td className={`${td} text-white`}>{r.degree}</td>
                    <td className="py-3 text-violet-300 font-medium">{r.median}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Across the whole workforce rather than new hires, BLS data show the same direction. Full-time workers
            aged 25 and over with a master&apos;s degree earned a median of $1,876 a week in 2025 (about $97,500 a
            year), against $1,578 (about $82,000) for those with only a bachelor&apos;s degree.<Cite n={14} /> GMAC
            notes that all of its 2026 projections are slightly below 2025&apos;s, when the MBA figure was $125,000.
            The change is within the survey&apos;s margin of error.
          </p>
        </section>

        <RelatedLinks
          links={[
            { href: "/mba-roi-calculator", label: "MBA ROI calculator", description: "Full DCF model: NPV, IRR & break-even for any program in 60 seconds." },
            { href: "/post-mba-salary", label: "Post-MBA salary 2026", description: "First-year pay by industry, signing bonus and city." },
            { href: "/mba-salary-increase", label: "Does an MBA increase salary?", description: "How much pay rises from pre- to post-MBA." },
            { href: "/mba-break-even", label: "MBA break-even period", description: "How long an MBA takes to pay off, by career track." },
          ]}
        />

        <FaqSection items={faqItems} />

        {/* ── Sources ── */}
        <section id="sources" className="space-y-4 border-t border-white/10 pt-10">
          <h2 className="text-xl font-semibold tracking-tight">Sources</h2>
          <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-400 leading-relaxed">
            {SOURCES.map((s, i) => (
              <li key={s.href} id={`source-${i + 1}`}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 underline underline-offset-2">{s.label}</a>
              </li>
            ))}
          </ol>
          <p className="text-xs text-slate-500 leading-relaxed">
            School figures are median base salaries for full-time MBA graduates who accepted US and international
            jobs, as reported by each school or by outlets summarizing its official report. Medians exclude
            signing and performance bonuses, equity and carried interest. GMAC figures are employers&apos;
            projections, not reported salaries. See our{" "}
            <Link href="/editorial-policy" className="underline underline-offset-2">editorial policy</Link> for how we
            source and update data.
          </p>
        </section>

        <SiteFooter note="Salary data from school employment reports, GMAC's 2026 Corporate Recruiters Survey and BLS. Ranges after year 2 are estimates; individual outcomes vary." />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema) }} />
    </main>
  )
}
