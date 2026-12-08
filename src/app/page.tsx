import { cookies } from "next/headers";
import { Suspense } from "react";
import { HomeCatalog } from "@/components/HomeCatalog";
import { PicksSeed } from "@/components/PicksProvider";
import { HOMEBREW_INSTALL } from "@/lib/command";
import { PICKS_COOKIE, picksFromCookie, picksFromParams } from "@/lib/picks";

const steps = [
  { title: "Choose a mix", body: "Start from Essentials, Developer or another mix, then add or remove apps until it looks like your Mac." },
  { title: "Copy the command", body: "One button copies everything. Apps install as Homebrew casks, tools as formulae." },
  { title: "Paste it into Terminal", body: "Press ⌘ Space, type Terminal, press Return, then paste and press Return again. Homebrew does the rest." },
];

const faq = [
  {
    q: "Do I need Homebrew first?",
    a: "Yes. Homebrew is the free installer the command uses. Tick “Add the Homebrew installer” the first time, or install it from brew.sh. Apps marked Download only work without it.",
  },
  {
    q: "Does picking an app change my Mac?",
    a: "No. This page only writes text. Nothing happens until you paste the command into Terminal yourself.",
  },
  {
    q: "What is a Brewfile?",
    a: "A small text file listing your picks. Keep it, and on your next Mac run `brew bundle` in the same folder to install the same setup.",
  },
  {
    q: "Apps and command line tools: what is the difference?",
    a: "Apps open in a window, like Chrome or Raycast. Command line tools run inside Terminal, like git. The command installs both, on separate lines.",
  },
  {
    q: "How do I save or share my Mac?",
    a: "Your picks stay in this browser and in the page address. Use Share link to copy an address that opens the same setup anywhere.",
  },
];

/**
 * Renders per visit with the picks a shared link or this browser's cookie names,
 * so the first paint already shows the right mix instead of switching after load.
 */
async function SeededCatalog({ searchParams }: { searchParams: PageProps<"/">["searchParams"] }) {
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const initial =
    picksFromParams(one(params.mix), one(params.apps)) ?? picksFromCookie((await cookies()).get(PICKS_COOKIE)?.value);
  if (!initial) return <HomeCatalog />;
  return (
    <PicksSeed initial={initial}>
      <HomeCatalog />
    </PicksSeed>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <>
      {/* The static shell shows the default mix; the request fills in the visitor's own. */}
      <Suspense fallback={<HomeCatalog />}>
        <SeededCatalog searchParams={searchParams} />
      </Suspense>

      <section id="how" className="how" aria-labelledby="how-title">
        <h2 id="how-title" className="how-title">
          How it works
        </h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <h2 className="how-subtitle">Questions</h2>
        <div className="faq">
          {faq.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <p className="installer-line">
          The Homebrew installer, from brew.sh: <code>{HOMEBREW_INSTALL}</code>
        </p>
      </section>
    </>
  );
}
