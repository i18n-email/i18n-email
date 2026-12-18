import { Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  Atom,
  Check,
  ChevronsLeftRight,
  CodeXml,
  Cpu,
  Database,
  FileText,
  Layers,
  Mountain,
  Plane,
  ScanLine,
  Triangle,
} from "lucide-react";
import { type CSSProperties, useState } from "react";
import styles from "@/styles/showcase.module.css";

function Guide({ page, children }: { page: string; children: string }) {
  return (
    <Link className={styles.guide} to="/docs/$" params={{ _splat: page }}>
      {children} <ArrowRight size={15} />
    </Link>
  );
}

function Pass({ italian = false }: { italian?: boolean }) {
  const labels = italian
    ? [
        "Carta d’imbarco",
        "New York",
        "Roma",
        "Volo",
        "Gate",
        "Posto",
        "Imbarco",
      ]
    : [
        "Boarding pass",
        "New York",
        "Rome",
        "Flight",
        "Gate",
        "Seat",
        "Boarding",
      ];
  return (
    <div className={styles.ticket} lang={italian ? "it" : "en"}>
      <div className={styles.airline}>
        <span>
          <Plane size={17} fill="currentColor" /> Meridian
        </span>
        {labels[0]}
      </div>
      <div className={styles.itinerary}>
        <div>
          <b>JFK</b>
          {labels[1]}
        </div>
        <span>
          <Plane size={22} fill="currentColor" />
        </span>
        <div>
          <b>FCO</b>
          {labels[2]}
        </div>
      </div>
      <div className={styles.details}>
        {["MR 108", "B12", "14A", "09:40"].map((value, index) => (
          <div key={value}>
            {labels[index + 3]}
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className={styles.barcode} />
    </div>
  );
}

function Template() {
  const [split, setSplit] = useState(50);
  return (
    <section className={styles.compare}>
      <div>
        <div className={styles.kicker}>
          <ScanLine size={16} />
          Template preservation
        </div>
        <h2>
          Change the words.
          <br />
          <span>Keep the design.</span>
        </h2>
        <p>
          Translate the subject, visible text, and image descriptions while
          keeping your HTML structure, styles, and links in place.
        </p>
        <Guide page="usage">Explore template formats</Guide>
      </div>
      <div className={styles.stage}>
        <div
          className={styles.slider}
          style={{ "--split": split + "%" } as CSSProperties}
        >
          <Pass italian />
          <div className={styles.original}>
            <Pass />
          </div>
          <span className={styles.divider}>
            <ChevronsLeftRight size={18} />
          </span>
          <input
            aria-label="Compare English and Italian boarding passes"
            aria-valuetext={`${split}% English, ${100 - split}% Italian`}
            type="range"
            min="0"
            max="100"
            value={split}
            onChange={(event) => setSplit(event.target.valueAsNumber)}
          />
        </div>
        <div className={styles.legend}>
          <span>English</span>Drag to compare<span lang="it">Italiano</span>
        </div>
      </div>
    </section>
  );
}

function Direction() {
  const [rtl, setRtl] = useState(true);
  return (
    <section className={styles.feature}>
      <div className={styles.kicker}>
        <ArrowLeftRight size={16} />
        Text direction
      </div>
      <h3>Read it from either side.</h3>
      <p>
        Hebrew, Arabic, and other right-to-left locales get{" "}
        <code>dir="rtl"</code> automatically. Switch languages to see how a
        receipt adapts.
      </p>
      <div className={styles.visual}>
        <div
          className={styles.receipt}
          key={String(rtl)}
          dir={rtl ? "rtl" : "ltr"}
          lang={rtl ? "he" : "en"}
        >
          <div>
            <span>
              <Check size={14} strokeWidth={3} />
            </span>
            {rtl ? "התשלום התקבל" : "Payment received"}
          </div>
          <div>
            {rtl ? "מינוי חודשי" : "Monthly plan"}
            <bdi dir="ltr">$24.00</bdi>
          </div>
          <div>
            {rtl ? "סה״כ" : "Total"}
            <bdi dir="ltr">$24.00</bdi>
          </div>
        </div>
      </div>
      <div className={styles.switcher}>
        <button type="button" aria-pressed={!rtl} onClick={() => setRtl(false)}>
          English
        </button>
        <button
          type="button"
          lang="he"
          aria-pressed={rtl}
          onClick={() => setRtl(true)}
        >
          עברית
        </button>
      </div>
    </section>
  );
}

const messages = Array.from({ length: 100 }, (_, index) => index);
function Cache() {
  const [enabled, setEnabled] = useState(true);
  return (
    <section className={styles.feature}>
      <div className={styles.kicker}>
        <Database size={16} />
        Translation cache
      </div>
      <h3>Translate once. Reuse it.</h3>
      <p>
        Simulate 100 identical emails sent in sequence to the same locale. With
        a cache, only the first needs a translation.
      </p>
      <div className={styles.visual}>
        <div className={styles.matrix} aria-hidden="true">
          {messages.map((index) => (
            <i
              key={index}
              data-hit={enabled && index > 0}
              style={{ transitionDelay: index * 4 + "ms" }}
            />
          ))}
        </div>
        <div className={styles.counts} aria-live="polite">
          <span>{enabled ? "1 translation" : "100 translations"}</span>
          <span>{enabled ? 99 : 0} cache hits</span>
        </div>
      </div>
      <div className={styles.cacheControls}>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Simulate caching"
          onClick={() => setEnabled(!enabled)}
        >
          <i />
          Cache {enabled ? "on" : "off"}
        </button>
        <Guide page="caching">Cache setup</Guide>
      </div>
    </section>
  );
}

const providers = [
  {
    name: "OpenAI",
    icon: Layers,
    page: "installation",
    detail:
      "Pass an OpenAI API key directly to createI18nEmail and choose a model.",
  },
  {
    name: "Vercel AI SDK",
    icon: Triangle,
    page: "integrations/vercel-ai-sdk",
    detail:
      "Pass a language model from an AI SDK provider such as Anthropic, Google, or OpenAI.",
  },
  {
    name: "TanStack AI",
    icon: Mountain,
    page: "integrations/tanstack-ai",
    detail:
      "Reuse a TanStack AI adapter to translate emails with the provider you already use.",
  },
];
const inputs = [
  { name: "React Email", icon: Atom },
  { name: "HTML", icon: CodeXml },
  { name: "Plain text", icon: FileText },
];
function Connections({ active }: { active?: number }) {
  return (
    <svg
      className={styles.traces}
      viewBox="0 0 200 204"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {[
        "M0 30 H55 C100 30 100 81 145 81 H200",
        "M0 102 H200",
        "M0 174 H55 C100 174 100 123 145 123 H200",
      ].map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#39393c" />
          {(active === undefined || active === i) && (
            <path
              className={styles.pulse}
              d={d}
              pathLength="100"
              strokeDasharray="20 80"
              style={{ animationDelay: -i * 0.7 + "s" }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
function Integrations() {
  const [selected, setSelected] = useState(1);
  const provider = providers[selected];
  return (
    <section className={styles.integrations}>
      <div className={styles.kicker}>
        <Cpu size={16} />
        Integrations
      </div>
      <h2>
        Your templates. <span>Your model.</span>
      </h2>
      <div className={styles.circuit}>
        <div className={styles.nodes}>
          {inputs.map(({ name, icon: Icon }) => (
            <div key={name}>
              <Icon size={17} />
              {name}
            </div>
          ))}
        </div>
        <Connections />
        <div className={styles.chip}>
          <div>
            <svg
              aria-hidden="true"
              viewBox="0 0 32 24"
              width="32"
              fill="currentColor"
            >
              <path d="M1 2h30L16 14zM0 5l10 8L0 21zm32 0-10 8 10 8zM3 23l9-8 4 3 4-3 9 8z" />
            </svg>
            i18n-email
          </div>
        </div>
        <Connections active={selected} />
        <div className={styles.nodes}>
          {providers.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              <Icon size={17} />
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.backend} aria-live="polite">
        <p>{provider.detail}</p>
        <Guide page={provider.page}>{provider.name + " setup"}</Guide>
      </div>
    </section>
  );
}

export function Showcase() {
  return (
    <div className={styles.showcase}>
      <Template />
      <div className={styles.pair}>
        <Direction />
        <Cache />
      </div>
      <Integrations />
      <section className={styles.send}>
        <svg
          viewBox="0 0 1160 320"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i.toString()}
              d={`M-20 ${40 + i * 10} C230 ${460 - i * 14} 300 ${80 + i * 9} 580 220 S970 ${-260 + i * 20} 1180 ${190 + i * 5}`}
            />
          ))}
        </svg>
        <h2>Send with Resend.</h2>
        <p>
          Add a locale to <code>emails.send()</code> and translate on the way
          out.
        </p>
        <Guide page="integrations/resend">Connect Resend</Guide>
      </section>
    </div>
  );
}
