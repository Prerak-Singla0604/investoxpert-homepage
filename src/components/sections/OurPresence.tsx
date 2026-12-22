import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

import type { Office, Stat } from "@/types";

export function OurPresence({ offices, stats }: { offices: Office[]; stats: Stat[] }) {
  return (
    <section id="contact" aria-labelledby="presence-title" className="scroll-mt-6 bg-white">
      <div className="container-page py-16 lg:pt-[150px] lg:pb-[100px]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:px-3.5">
          <div>
            <p className="text-base font-medium text-brand uppercase">Our Presence</p>
            <h2 id="presence-title" className="mt-2 text-xl font-medium text-ink">
              Across Cities. United by Expertise.
            </h2>
          </div>
          <p className="max-w-[645px] text-xs leading-[18px] font-light text-black/50 lg:mt-3">
            Our growing presence across India allows us to deliver local market insights and personalized support
            wherever your real estate journey takes you.
          </p>
        </div>

        <ul className="mt-6 grid gap-x-3 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <li key={office.city}>
              <OfficeCard office={office} />
            </li>
          ))}
        </ul>

        <StatsBar stats={stats} />
      </div>
    </section>
  );
}

function OfficeCard({ office }: { office: Office }) {
  const rows = [
    { icon: MapPin, label: "Address", content: <address className="not-italic">{office.address}</address> },
    { icon: Clock, label: "Opening hours", content: office.hours },
    {
      icon: Phone,
      label: "Phone",
      content: (
        <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="hover:text-brand">
          {office.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      label: "Email",
      content: (
        <a href={`mailto:${office.email}`} className="hover:text-brand">
          {office.email}
        </a>
      ),
    },
  ];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[12.6px] bg-white shadow-card">
      <div className="relative h-[159px] shrink-0">
        <Image
          src={office.image}
          alt={`${office.city} landmark`}
          fill
          sizes="(min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute top-2.5 left-2.5 rounded-md bg-brand px-4 py-2 font-inter text-[11.5px] leading-none font-bold text-white">
          {office.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-2.5 pb-2.5">
        <h3 className="text-lg leading-[27px] font-medium text-ink-soft">{office.city}</h3>
        <dl className="mt-3 flex flex-col gap-3.5 text-[10px] leading-[14px] text-black/50">
          {rows.map(({ icon: Icon, label, content }) => (
            <div key={label} className="flex items-start gap-3.5">
              <dt className="shrink-0 pt-px">
                <Icon className="size-3 text-black" strokeWidth={2.25} aria-hidden />
                <span className="sr-only">{label}</span>
              </dt>
              <dd>{content}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex gap-2 pt-4">
          <a
            href={office.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-[2.5px] border-[1.5px] border-[#DDD] text-[10px] font-medium text-black transition-colors hover:border-black"
          >
            View On Maps <MapPin className="size-3 fill-black text-white" strokeWidth={2} aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            // Appointments are booked by phone.
            href={`tel:${office.phone.replace(/\s/g, "")}`}
            className="inline-flex h-8 flex-[1.08] items-center justify-center rounded-[2.5px] bg-brand text-[10px] font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </article>
  );
}

function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-6 rounded-[14.6px] bg-[linear-gradient(90deg,#1C0309_0%,#820F2B_50%,#1C0309_100%)] px-6 py-7 text-white min-[480px]:grid-cols-2 lg:flex lg:h-[135px] lg:items-center lg:justify-between lg:gap-0 lg:px-[42px] lg:py-0">
      {stats.map((stat, index) => (
        <li key={stat.label} className="flex items-center gap-5 lg:gap-7">
          {index > 0 ? <span aria-hidden className="hidden h-[73px] w-[1.5px] bg-white lg:-ml-1 lg:mr-0 lg:block" /> : null}
          <Image src={stat.icon} alt="" width={52} height={52} className="size-11 shrink-0 lg:size-[52px]" />
          <div>
            {stat.value ? <p className="text-[29px] leading-[44px]">{stat.value}</p> : null}
            <p className="text-[13px] leading-5">{stat.label}</p>
            <p className="max-w-[170px] text-[11px] leading-4">{stat.caption}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
