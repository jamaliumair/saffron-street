import { ArrowDown, Flame, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Props-driven and reusable, as required by the assignment.
export default function Hero({ eyebrow, title, subtitle }) {
  return <section className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-[330px] rounded-full border-[42px] border-[#d9a441]/15" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-12 size-64 rounded-full border border-[#d9a441]/40" />
    <div className="relative max-w-2xl">
      <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[.22em] text-[#efc178]"><Flame size={15} />{eyebrow}</div>
      <h1 className="display-font text-4xl font-bold leading-[1.08] sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-lg text-sm leading-6 text-[#dce5dd] sm:text-base">{subtitle}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4"><Button asChild className="bg-[#efc178] text-primary hover:bg-[#f6d49c]"><a href="#menu">Explore the menu <ArrowDown /></a></Button><span className="flex items-center gap-1.5 text-sm text-[#dce5dd]"><MapPin size={15} /> Karachi, Pakistan</span></div>
    </div>
  </section>;
}
