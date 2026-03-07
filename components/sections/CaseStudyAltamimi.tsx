"use client";

import { ArrowRight, Layers3, Database, Triangle, CreditCard } from "lucide-react";

export default function CaseStudyAltamimi() {
  return (
    <section className="relative overflow-hidden bg-[#f4f1f8] py-16 md:py-20">
      {/* background grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #6b5b950f 1px, transparent 1px),
            linear-gradient(to bottom, #6b5b950f 1px, transparent 1px)
          `,
          backgroundSize: "44px 44px",
        }}
      />

      {/* subtle glows */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#d9c8ff]/30 blur-3xl" />
      <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-[#eddcff]/45 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="relative overflow-hidden rounded-[34px] border border-[#dccff0] bg-white/55 shadow-[0_20px_60px_rgba(169,138,230,0.12)] backdrop-blur-sm">
          {/* top tint */}
          <div className="absolute inset-x-0 top-0 h-[180px] bg-[linear-gradient(90deg,rgba(232,223,248,0.8),rgba(243,239,250,0.75),rgba(232,218,250,0.8))]" />

          {/* bottom wave */}
          <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-[34%] opacity-40">
            <svg viewBox="0 0 500 160" className="h-full w-full" fill="none">
              <path
                d="M10 120C90 90 145 82 220 102C290 121 352 123 490 80"
                stroke="#e5d7fb"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M40 145C120 120 195 114 275 130C348 145 405 138 495 102"
                stroke="#efe7ff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid gap-10 px-8 py-8 md:px-12 md:py-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[390px_minmax(0,1fr)]">
            {/* LEFT */}
            <div className="flex flex-col items-center justify-start pt-4 md:pt-6">
              <div className="relative">
                <div className="absolute inset-0 scale-95 rounded-full bg-[#cab2ff]/20 blur-3xl" />

                {/* phone */}
                <div className="relative w-[255px] rounded-[42px] border-[7px] border-[#0a0f19] bg-[#0b1220] p-[8px] shadow-[0_22px_45px_rgba(17,20,34,0.22)]">
                  <div className="absolute left-1/2 top-[9px] z-20 h-[26px] w-[96px] -translate-x-1/2 rounded-full bg-black" />

                  <div className="relative h-[530px] overflow-hidden rounded-[32px] bg-[#091325] text-white">
                    {/* status */}
                    <div className="flex items-center justify-between px-4 pt-3 text-[10px] text-white/95">
                      <span>1:09</span>
                      <span className="tracking-[0.2em] text-white/80">◌◌◌</span>
                    </div>

                    <div className="px-4 pt-3">
                      <div className="flex items-center justify-between">
                        <div className="text-[11px] font-medium text-white/90">Altamimi</div>
                        <div className="rounded-full bg-white/10 px-2.5 py-1 text-[8px] text-white/75">
                          CRM • Admin View
                        </div>
                      </div>

                      <div className="mt-4 overflow-hidden rounded-[18px] border border-white/5 bg-[linear-gradient(180deg,#243554_0%,#10203b_100%)]">
                        <div className="relative h-[195px]">
                          <div className="absolute right-6 top-4 h-12 w-12 rounded-full bg-white/15 blur-xl" />
                          <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.16))]" />
                          <div className="absolute bottom-5 left-4">
                            <div className="text-[10px] uppercase tracking-[0.22em] text-white/55">
                              Curated for Dubai buyers
                            </div>
                            <div className="mt-3 max-w-[150px] text-[18px] font-semibold leading-[1.05] text-white/96">
                              Dynamic Real
                              <br />
                              Estate Platform
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <Tag bg="bg-[#cdf0cf]" text="text-[#315638]" label="Dynamic Pages" />
                        <Tag bg="bg-white/10" text="text-white/78" label="Lead Routing" />
                        <Tag bg="bg-[#ecd8c2]" text="text-[#5d4634]" label="CRM Logic" />
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="overflow-hidden rounded-[16px] border border-white/5 bg-[#101b2f]"
                          >
                            <div className="h-[54px] bg-[linear-gradient(180deg,#314569_0%,#223452_100%)]" />
                            <div className="space-y-2 px-3 py-3">
                              <div className="h-2 w-16 rounded-full bg-white/14" />
                              <div className="h-2 w-10 rounded-full bg-white/10" />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-[18px] border border-white/5 bg-[#0d1728] px-3 py-3">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div key={i} className="mb-2 grid grid-cols-[1fr_58px_44px] gap-2 last:mb-0">
                            <div className="h-2 rounded-full bg-white/10" />
                            <div className="h-2 rounded-full bg-white/10" />
                            <div className="h-2 rounded-full bg-white/10" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="#"
                className="mt-9 inline-flex items-center gap-3 text-[26px] font-medium tracking-[-0.04em] text-[#22263b] transition hover:translate-x-1"
              >
                <span>View Case Study</span>
                <ArrowRight className="h-7 w-7" strokeWidth={1.8} />
              </a>
            </div>

            {/* RIGHT */}
            <div className="min-w-0">
              <div className="pt-2 md:pt-4">
                <h2 className="max-w-[760px] text-[54px] font-black uppercase leading-[0.93] tracking-[-0.06em] text-[#10121c] md:text-[72px] lg:text-[86px] xl:text-[92px]">
                  ALTAMIMI REAL ESTATE PLATFORM
                </h2>

                <p className="mt-5 text-[34px] leading-none tracking-[-0.05em] text-[#6e6b79] md:text-[42px]">
                  Luxury brokerage digital infrastructure
                </p>
              </div>

              <div className="mt-10 rounded-[28px] bg-white/58 px-8 py-8 shadow-[0_10px_30px_rgba(182,160,226,0.08)] ring-1 ring-[#ece5f4] backdrop-blur-sm md:px-10 md:py-9">
                <div className="grid gap-8 lg:grid-cols-[1.08fr_0.72fr]">
                  <div className="pr-0 lg:pr-8">
                    <div className="border-b border-[#ece7f1] pb-8">
                      <h3 className="text-[34px] font-bold tracking-[-0.05em] text-[#131722]">
                        Problem
                      </h3>
                      <p className="mt-4 max-w-[430px] text-[24px] leading-[1.28] tracking-[-0.04em] text-[#3f4352]">
                        Legacy CRM slowed lead processing by 60%.
                      </p>
                    </div>

                    <div className="pt-8">
                      <h3 className="text-[34px] font-bold tracking-[-0.05em] text-[#131722]">
                        Solution
                      </h3>
                      <p className="mt-4 max-w-[560px] text-[23px] leading-[1.34] tracking-[-0.04em] text-[#3f4352]">
                        Built a custom Next.js platform with{" "}
                        <span className="font-semibold text-[#181c28]">
                          dynamic SEO pages
                        </span>{" "}
                        and automated lead routing.
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#ece7f1] pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
                    <h3 className="text-[34px] font-bold tracking-[-0.05em] text-[#131722]">
                      Tech Stack
                    </h3>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <StackPill icon={<Layers3 className="h-5 w-5" />} label="Next.js" />
                      <StackPill icon={<Database className="h-5 w-5" />} label="Supabase" />
                      <StackPill icon={<Triangle className="h-4 w-4 fill-current" />} label="Vercel" />
                      <StackPill icon={<CreditCard className="h-5 w-5" />} label="Stripe" />
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#ece7f1] pt-8">
                  <h3 className="text-[34px] font-bold tracking-[-0.05em] text-[#131722]">
                    Impact
                  </h3>

                  <div className="mt-7 grid gap-4 md:grid-cols-3">
                    <Metric value="10x" label="Page Speed Improvement" />
                    <Metric value="80%" label="Faster Lead Assignment" />
                    <Metric value="120+" label="Dynamic SEO Pages" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute left-[8%] top-[28%] h-1.5 w-1.5 rounded-full bg-white" />
            <div className="absolute right-[10%] top-[15%] h-1.5 w-1.5 rounded-full bg-white" />
            <div className="absolute left-[15%] bottom-[20%] h-1 w-1 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Tag({
  bg,
  text,
  label,
}: {
  bg: string;
  text: string;
  label: string;
}) {
  return (
    <div className={`${bg} ${text} rounded-[10px] px-3 py-2 text-[9px] font-medium leading-none`}>
      {label}
    </div>
  );
}

function StackPill({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#e8e1ef] bg-[#fbfafc] px-5 py-3 text-[18px] font-medium tracking-[-0.03em] text-[#2b3040] shadow-[0_2px_8px_rgba(60,50,100,0.04)]">
      <span className="text-[#6bc98f]">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function Metric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-[22px] bg-[#fcfbfc] px-6 py-6 shadow-[0_4px_16px_rgba(60,50,100,0.04)] ring-1 ring-[#f0ebf4]">
      <div className="text-[58px] font-semibold leading-none tracking-[-0.06em] text-[#11131c]">
        {value}
      </div>
      <div className="mt-4 max-w-[160px] text-[18px] leading-[1.15] tracking-[-0.04em] text-[#3c4250]">
        {label}
      </div>
    </div>
  );
}