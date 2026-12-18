import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Globe,
  Mail,
  Search,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { Author } from "@/components/author";
import { MailGlobe } from "@/components/mail-globe";
import { Showcase } from "@/components/showcase";
import { baseOptions } from "@/lib/layout.shared";
import "@/styles/home.css";

export const Route = createFileRoute("/")({
  component: Home,
  loader: () => loadExample(),
});

const examples = [
  [
    "es",
    "Español",
    "¡Bienvenido, Dan!",
    "Tu cuenta está lista. Ya puedes crear tu primer proyecto.",
    "Crear proyecto",
  ],
  [
    "fr",
    "Français",
    "Bienvenue, Dan !",
    "Ton compte est prêt. Tu peux maintenant créer ton premier projet.",
    "Créer un projet",
  ],
  [
    "ja",
    "日本語",
    "ようこそ、Danさん！",
    "アカウントの準備ができました。最初のプロジェクトを作成しましょう。",
    "プロジェクトを作成",
  ],
  [
    "ar",
    "العربية",
    "مرحبًا يا دان!",
    "حسابك جاهز. يمكنك الآن إنشاء مشروعك الأول.",
    "إنشاء مشروع",
  ],
  [
    "pl",
    "Polski",
    "Witaj, Dan!",
    "Twoje konto jest gotowe. Możesz teraz utworzyć swój pierwszy projekt.",
    "Utwórz projekt",
  ],
  [
    "en",
    "English",
    "Welcome, Dan!",
    "Your account is ready. You can now create your first project.",
    "Create project",
  ],
  [
    "de",
    "Deutsch",
    "Willkommen, Dan!",
    "Dein Konto ist bereit. Du kannst jetzt dein erstes Projekt erstellen.",
    "Projekt erstellen",
  ],
  [
    "he",
    "עברית",
    "ברוך הבא, דן!",
    "החשבון שלך מוכן. עכשיו אפשר ליצור את הפרויקט הראשון שלך.",
    "יצירת פרויקט",
  ],
] as const;

type ExampleData = (typeof examples)[number];

const formats = ["React Email", "HTML", "Plain text"] as const;
function exampleCode(format: (typeof formats)[number], locale: string) {
  const input = {
    "React Email": 'react: <WelcomeEmail name="Dan" />',
    HTML: "html: welcomeHtml",
    "Plain text":
      'text: "Your account is ready. You can now create your first project."',
  }[format];
  const templateImport = {
    "React Email": 'import { WelcomeEmail } from "./emails/welcome";',
    HTML: 'import { welcomeHtml } from "./emails/welcome";',
    "Plain text": "",
  }[format];
  return `import { createI18nEmail } from "i18n-email";
${templateImport}

const i18n = createI18nEmail({
  openaiApiKey: process.env.OPENAI_API_KEY!,
});

const { subject, ${format === "Plain text" ? "text" : "html"} } = await i18n.translate({
  locale: "${locale}",
  subject: "Welcome, Dan!",
  ${input},
});`;
}

const loadExample = createServerFn({ method: "GET" }).handler(async () => {
  const { highlight } = await import("@/lib/highlight");
  return Promise.all(
    formats.map((format) => highlight(exampleCode(format, "__LOCALE__"))),
  );
});

function CopyButton({
  value,
  children,
}: {
  value: string;
  children?: React.ReactNode;
}) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus(""), 1800);
  }
  return (
    <button
      type="button"
      className="copy"
      aria-label={children ? "Copy install command" : "Copy code"}
      onClick={copy}
    >
      {children}
      {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      <span role="status">{status}</span>
    </button>
  );
}

function Mark() {
  return (
    <svg
      aria-hidden="true"
      width="30"
      height="24"
      viewBox="0 0 30 24"
      fill="currentColor"
    >
      <path d="M1 3h28L15 14zM0 6l10 8-10 8zm30 0v16l-10-8zM3 23l9-7 3 2.4 3-2.4 9 7z" />
    </svg>
  );
}

function Header() {
  const { setOpenSearch } = useSearchContext();
  return (
    <header>
      <nav>
        <a href="/" className="brand">
          <Mark />
          i18n-email
        </a>
        <Link to="/docs/$" params={{ _splat: "" }}>
          Docs
        </Link>
        <Link
          className="api-link"
          to="/docs/$"
          params={{ _splat: "api-reference" }}
        >
          API Reference
        </Link>
        <button
          type="button"
          onClick={() => setOpenSearch(true)}
          aria-label="Search documentation"
        >
          <Search size={15} />
          <span>Search docs</span>
          <kbd>⌘ K</kbd>
        </button>
        <a aria-label="GitHub repository" href={baseOptions().githubUrl}>
          <Github size={19} fill="currentColor" />
        </a>
      </nav>
    </header>
  );
}

function Example({
  example,
  onChange,
}: {
  example: ExampleData;
  onChange: (item: ExampleData) => void;
}) {
  const highlighted = Route.useLoaderData();
  const [tab, setTab] = useState(0);
  const [locale, label, title, body, action] = example;
  const plain = formats[tab] === "Plain text";
  return (
    <section
      id="email-example"
      className="example"
      aria-label="Translation example"
    >
      <div className="source">
        <div className="bar">
          {formats.map((format, i) => (
            <button
              type="button"
              key={format}
              aria-pressed={tab === i}
              onClick={() => setTab(i)}
            >
              {format}
            </button>
          ))}
          <CopyButton value={exampleCode(formats[tab], locale)} />
        </div>
        <div className="snippet">
          <pre>
            <code>
              {highlighted[tab].map((line, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static numbered source lines
                <span key={i} className="line">
                  {line.map((token) => (
                    <span key={token.offset} style={{ color: token.color }}>
                      {token.content.replace("__LOCALE__", locale)}
                    </span>
                  ))}
                  {i < highlighted[tab].length - 1 ? "\n" : null}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
      <div className="result">
        <div className="bar">
          <Mail size={16} />
          Preview
          <label>
            <Globe size={14} />
            {label}
            <ChevronDown size={14} />
            <select
              aria-label="Preview language"
              value={locale}
              onChange={(e) => onChange(examples[e.target.selectedIndex])}
            >
              {examples.map(([id, name]) => (
                <option value={id} key={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div
          className={plain ? "paper plain" : "paper"}
          aria-live="polite"
          dir={locale === "ar" || locale === "he" ? "rtl" : "ltr"}
          lang={locale}
        >
          {!plain && <Mark />}
          <h2>{title}</h2>
          <p>{body}</p>
          {!plain && <span>{action}</span>}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [example, setExample] = useState<ExampleData>(examples[0]);
  const [locale, language, subject] = example;
  return (
    <div className="landing dark">
      <Header />
      <main>
        <section className="hero">
          <div className="intro">
            <h1>
              One template.
              <br />
              <span>Every language.</span>
            </h1>
            <p>
              Translate transactional emails with AI in one call. Use the React
              Email, HTML, or plain text templates you already have.
            </p>
            <div className="actions">
              <Link to="/docs/$" params={{ _splat: "installation" }}>
                Get started <ArrowRight size={16} />
              </Link>
              <CopyButton value="npm i i18n-email">
                <Terminal size={15} />
                <code>npm i i18n-email</code>
              </CopyButton>
            </div>
          </div>
          <MailGlobe
            locale={locale}
            language={language}
            subject={subject}
            onSelect={(id) => {
              const next = examples.find(([code]) => code === id);
              if (next) setExample(next);
            }}
          />
        </section>
        <Example example={example} onChange={setExample} />
        <Showcase />
        <Author />
      </main>
      <footer>
        <span className="brand">
          <Mark />
          i18n-email
        </span>
        <Link to="/docs/$" params={{ _splat: "" }}>
          Docs
        </Link>
        <a href={baseOptions().githubUrl}>GitHub</a>
        <a href="https://www.npmjs.com/package/i18n-email">npm</a>
        <a href={`${baseOptions().githubUrl}/blob/main/LICENSE.md`}>
          MIT License
        </a>
      </footer>
    </div>
  );
}
