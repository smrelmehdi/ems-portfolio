"use client";

import Image from "next/image";

type Project = {
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  tech: string[];
  impactTitle: string;
  impactPoints: string[];
  image: string;
};

const projects: Project[] = [
  {
    title: "ALTAMIMI REAL ESTATE PLATFORM",
    subtitle: "Luxury brokerage digital infrastructure",
    problem: "Legacy system slowed lead processing by 60%.",
    solution: "Custom CMS with dynamic Next.js pages.",
    tech: ["Next.js", "Supabase", "Vercel", "Stripe"],
    impactTitle: "10x page speed improvement",
    impactPoints: [
      "80% faster lead assignment",
      "Dynamic SEO pages generated",
    ],
    image: "/projects/altamimi-platform.png",
  },
  {
    title: "REAL ESTATE CRM SYSTEM",
    subtitle: "Lead routing & agent automation platform",
    problem: "Agent productivity low due to manual entry.",
    solution: "Automated lead routing & workflows.",
    tech: ["Next.js", "Postgres", "Vercel", "Node.js"],
    impactTitle: "45% efficiency gain",
    impactPoints: [
      "Automated lead routing",
      "45% faster agent response",
    ],
    image: "/projects/crm-system.png",
  },
  {
    title: "INVESTOR ROI CALCULATOR",
    subtitle: "Interactive tool for projecting returns",
    problem: "Complex return calculations difficult for clients.",
    solution: "Interactive tool with real-time projections.",
    tech: ["Next.js", "Supabase", "Vercel", "Recharts"],
    impactTitle: "92% user engagement",
    impactPoints: [
      "Increased investor lead conversions",
      "Instant ROI projections",
    ],
    image: "/projects/roi-calculator.png",
  },
];

function TechPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/8 bg-white px-3 py-1 text-[11px] font-medium text-[#3F3F46] shadow-[0_1px_2px_rgba(0,0,0,0.04)] md:text-xs">
      {label}
    </span>
  );
}

export default function CaseStudies() {
  return (
    <section className="relative overflow-hidden ">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-0 h-[260px] w-[260px] rounded-full bg-purple-300/35 blur-3xl md:h-[420px] md:w-[420px]" />
        <div className="absolute right-[-8%] top-10 h-[220px] w-[220px] rounded-full bg-yellow-200/40 blur-3xl md:h-[340px] md:w-[340px]" />
        <div className="absolute bottom-0 left-[-5%] h-[220px] w-[220px] rounded-full bg-pink-300/30 blur-3xl md:h-[360px] md:w-[360px]" />
        <div className="absolute bottom-10 right-[10%] h-[180px] w-[180px] rounded-full bg-violet-300/25 blur-3xl md:h-[280px] md:w-[280px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,120,140,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,140,0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* heading */}
        <div className="px-5 text-center md:px-8">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#111113] md:text-6xl">
            Case Studies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#666674] md:text-xl">
            Driving growth with impactful software solutions
          </p>
        </div>

        {/* horizontal scroll */}
        <div className="mt-12 md:mt-16">
          <div className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:gap-8 md:px-8">
            {projects.map((project, index) => (
              <article
                key={index}
                className="relative min-w-[92%] snap-center overflow-hidden rounded-[28px] border border-[#D8CCE9] bg-[linear-gradient(180deg,#FFFFFF_0%,#FAF7FF_100%)] shadow-[0_20px_60px_rgba(132,92,185,0.16)] md:min-w-[1120px]"
              >
                {/* card glow */}
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-violet-200/40 blur-3xl" />
                  <div className="absolute left-1/3 top-0 h-24 w-64 bg-purple-200/25 blur-3xl" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-300/50 to-transparent" />
                </div>

                <div className="relative grid grid-cols-1 gap-4 p-5 md:grid-cols-[300px_minmax(0,1fr)] md:gap-10 md:p-10">
                  {/* image side */}
                  <div className="flex items-center justify-center md:justify-start">
                    <div className="relative flex h-[320px] w-full items-center justify-center md:h-[420px] md:w-[260px]">
                      <div className="absolute inset-x-8 bottom-6 h-10 rounded-full bg-[#B78BE6]/25 blur-2xl md:inset-x-10" />
                      <div className="relative h-full w-[190px] md:w-[230px]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)]"
                          sizes="(max-width: 768px) 190px, 230px"
                        />
                      </div>
                    </div>
                  </div>

                  {/* content side */}
                  <div className="flex min-w-0 flex-col justify-center">
                    <div>
                      <h3 className="max-w-3xl text-[28px] font-semibold uppercase leading-[1.02] tracking-[-0.03em] text-[#111113] md:text-[46px]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#6E6E7A] md:text-[17px]">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* problem solution box */}
                    <div className="mt-6 rounded-[24px] border border-[#E9DEF7] bg-[linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(249,244,255,0.92)_100%)] px-4 py-5 shadow-[0_8px_24px_rgba(123,92,168,0.08)] md:mt-8 md:px-7 md:py-6">
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[15px] font-semibold uppercase tracking-[-0.02em] text-[#17171B] md:text-[16px]">
                              Problem
                            </span>
                            <span className="text-pink-500">➤</span>
                          </div>
                          <p className="mt-3 max-w-md text-sm leading-6 text-[#393943] md:text-[17px] md:leading-7">
                            {project.problem}
                          </p>
                        </div>

                        <div className="md:border-l md:border-[#E4D8F2] md:pl-8">
                          <div className="flex items-center gap-2">
                            <span className="text-[15px] font-semibold uppercase tracking-[-0.02em] text-[#17171B] md:text-[16px]">
                              Solution
                            </span>
                            <span className="text-emerald-500">↗</span>
                          </div>
                          <p className="mt-3 max-w-md text-sm leading-6 text-[#393943] md:text-[17px] md:leading-7">
                            {project.solution}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* tech */}
                    <div className="mt-6 md:mt-7">
                      <div className="text-[15px] font-medium text-[#444450] md:text-[18px]">
                        Tech Stack
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {project.tech.map((item) => (
                          <TechPill key={item} label={item} />
                        ))}
                      </div>
                    </div>

                    {/* impact */}
                    <div className="mt-6 md:mt-8">
                      <div className="text-[15px] font-medium text-[#444450] md:text-[18px]">
                        Impact
                      </div>

                      <div className="mt-3 inline-flex rounded-full bg-[#F2EF8C] px-4 py-2 text-[15px] font-semibold uppercase tracking-[-0.02em] text-[#17171B] shadow-[0_8px_24px_rgba(230,220,80,0.22)] md:text-[30px] md:leading-none">
                        {project.impactTitle}
                      </div>

                      <div className="mt-4 space-y-2">
                        {project.impactPoints.map((point) => (
                          <div
                            key={point}
                            className="flex items-start gap-2 text-sm text-[#393943] md:text-[17px]"
                          >
                            <span className="mt-[2px] text-emerald-500">✓</span>
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}