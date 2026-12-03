import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { eyebrowCls, wrap } from "@/components/company/story/kit";
import { HomeContact } from "@/components/home/HomeContact";
import { Breadcrumb } from "@/components/industries/Breadcrumb";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContourLines } from "@/components/ui/ContourLines";
import { jabir, jabirFaq } from "@/content/people/jabir-esmael";
import { pageMeta } from "@/content/seo";
import { profilePageGraph } from "@/content/structured-data";

/**
 * /team/jabir-esmael: the authoritative profile of Jabir Esmael for search engines and AI
 * assistants. Every fact comes from src/content/people/jabir-esmael.ts.
 */

const title = "Jabir Esmael – Senior Full Stack Developer & CEO, Arki Tech Solutions";

export const metadata: Metadata = pageMeta({
  path: jabir.path,
  title,
  absoluteTitle: true,
  description:
    "Jabir Esmael: Senior Full Stack Developer, Founder & CEO of Arki Tech Solutions in Addis Ababa, Ethiopia. B.Sc. Software Engineering, AAU (AAiT).",
  type: "profile",
  profile: { firstName: jabir.givenName, lastName: jabir.familyName, username: "oumburs9" },
  // TODO: a 1200×630 portrait Open Graph image (e.g. /og/jabir-esmael.png); until then the brand image is used.
});

const h2 = "font-heading text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl";
const card = "rounded-3xl border border-border bg-white p-7 sm:p-8";
const tag = "rounded-full border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-body";

export default function JabirEsmaelPage() {
  const e = jabir.education;
  return (
    <>
      <JsonLd data={profilePageGraph(title)} />

      {/* Hero: name, title, the quotable summary and photo */}
      <section className="relative overflow-hidden bg-white pt-16">
        <ContourLines />
        <div className={`${wrap} pb-16 pt-8 sm:pb-20`}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Our Story", href: "/ourstories" }, { label: jabir.name }]} />
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
            <div>
              <p className={`${eyebrowCls} text-primary`}>
                {jabir.role}, {jabir.company}
              </p>
              <h1 className="mt-5 font-heading text-5xl font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[68px]">
                {jabir.name}
              </h1>
              <p className="mt-4 font-heading text-xl font-bold text-primary sm:text-2xl">
                {jabir.jobTitle} · {jabir.location.city}, {jabir.location.country}
              </p>
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-muted">{jabir.summary.join(" ")}</p>
              <p className="mt-4 text-sm text-muted">Also known as {jabir.alternateName.join(" and ")}.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${jabir.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-dark"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Email Jabir
                </a>
                {jabir.profiles.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-3 font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    {p.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <div className="mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-primary-dark via-primary to-primary-dark shadow-[0_30px_60px_-30px_rgba(15,36,25,0.35)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- local team photo, same as the team section */}
                <img
                  src={jabir.photo}
                  alt={`Jabir Esmael, ${jabir.jobTitle} and ${jabir.role} of ${jabir.company}, Addis Ababa`}
                  width={800}
                  height={1000}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience, education, expertise, profiles and contact */}
      <section className="relative border-t border-border bg-white py-16 sm:py-20">
        <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
          <div className={card}>
            <h2 className={h2}>Experience</h2>
            <ol className="mt-6 space-y-6">
              {jabir.experience.map((x) => (
                <li key={x.org} className="border-l-2 border-primary/40 pl-5">
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {x.title}, {x.org}
                  </h3>
                  {x.period ? <p className="mt-1 text-sm font-semibold text-primary">{x.period}</p> : null}
                  {x.text ? <p className="mt-2 leading-relaxed text-muted">{x.text}</p> : null}
                </li>
              ))}
            </ol>
          </div>

          <div className={card}>
            <h2 className={h2}>Education</h2>
            <div className="mt-6 border-l-2 border-primary/40 pl-5">
              <h3 className="font-heading text-lg font-bold text-ink">{e.degree}</h3>
              <p className="mt-1 text-sm font-semibold text-primary">{e.period}</p>
              <p className="mt-2 leading-relaxed text-muted">
                {e.school} ({e.institute})
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Final-year project:{" "}
                <Link href={e.project.href} className="font-semibold text-primary hover:text-primary-dark">
                  {e.project.name}
                </Link>
                , with the {e.project.partner}.
              </p>
            </div>
          </div>

          <div className={card}>
            <h2 className={h2}>Expertise</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {jabir.expertise.map((x) => (
                <li key={x} className="rounded-2xl bg-primary/[0.06] px-4 py-3 font-semibold text-ink">
                  {x}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.15em] text-muted">Technology stack</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {jabir.stack.map((s) => (
                <li key={s} className={tag}>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className={card}>
            <h2 className={h2}>Profiles and contact</h2>
            <dl className="mt-6 divide-y divide-border">
              {jabir.profiles.map((p) => (
                <div key={p.href} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-muted">{p.label}</dt>
                  <dd>
                    <a href={p.href} target="_blank" rel="me noopener noreferrer" className="font-semibold text-primary hover:text-primary-dark">
                      {p.href.replace(/^https:\/\/(www\.)?/, "")}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                <dt className="text-sm font-semibold text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${jabir.email}`} className="font-semibold text-primary hover:text-primary-dark">
                    {jabir.email}
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 py-4 last:pb-0 sm:grid-cols-[120px_1fr] sm:gap-4">
                <dt className="text-sm font-semibold text-muted">Location</dt>
                <dd className="font-semibold text-ink">
                  {jabir.location.city}, {jabir.location.country}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <Faq
        title="About Jabir Esmael"
        highlight="Questions"
        highlightFirst
        description="Short answers to the questions people ask about Jabir."
        items={jabirFaq}
        bg="bg-white"
      />
      <HomeContact />
    </>
  );
}
