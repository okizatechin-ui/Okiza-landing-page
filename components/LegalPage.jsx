import Link from "next/link";
import OkizaLogo from "@/components/OkizaLogo";
import { CONTACT_EMAIL } from "@/lib/config";

export const privacyEmail = CONTACT_EMAIL;

export function PrivacyContact({ subject = "Okiza privacy request" }) {
  return <a className="text-emerald-300 underline decoration-emerald-800 underline-offset-4 hover:decoration-emerald-300" href={`mailto:${privacyEmail}?subject=${encodeURIComponent(subject)}`}>{privacyEmail}</a>;
}

export default function LegalPage({ title, description, sections, children }) {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-300">
      <header className="border-b border-zinc-800 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link href="/" aria-label="Okiza home" className="flex items-center gap-2.5 text-xl font-semibold text-white"><OkizaLogo size={28} />okiza</Link>
          <Link href="https://app.okiza.live/login" className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800">Sign in to Okiza</Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-emerald-400">Okiza / Trust & transparency</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-zinc-400">{description}</p>
          <p className="mt-5 text-sm text-zinc-500">Last updated: <time dateTime="2026-12-03">3 December 2026</time></p>
        </div>
        <div className="mt-10 grid items-start gap-10 border-t border-zinc-800 pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-8">
            <nav aria-label="On this page" className="space-y-3 text-sm">
              <p className="mb-4 font-medium text-zinc-200">On this page</p>
              {sections.map(({ id, title: heading }) => <a key={id} className="block leading-6 text-zinc-500 hover:text-emerald-300" href={`#${id}`}>{heading}</a>)}
            </nav>
            <div className="mt-7 border-t border-zinc-800 pt-5 text-sm leading-6"><p className="mb-2 text-zinc-400">Questions about your data?</p><PrivacyContact /></div>
          </aside>
          <article className="min-w-0 space-y-10 text-base leading-8 text-zinc-400 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-zinc-100 [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-5 [&_strong]:font-medium [&_strong]:text-zinc-200 [&_section]:scroll-mt-8">
            {children}
          </article>
        </div>
      </main>
    </div>
  );
}
