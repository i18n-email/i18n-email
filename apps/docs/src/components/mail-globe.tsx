import { ArrowDown, Mail } from "lucide-react";

// Projected onto the 600 × 500 viewBox of the Natural Earth texture.
// Offset the buttons so nearby destinations remain separate on small screens.
const destinations = [
  {
    country: "United States",
    code: "US",
    locale: "en",
    x: 175,
    y: 150,
    left: 105,
    top: 183,
  },
  {
    country: "Germany",
    code: "DE",
    locale: "de",
    x: 389,
    y: 121,
    left: 317,
    top: 48,
  },
  {
    country: "Poland",
    code: "PL",
    locale: "pl",
    x: 406,
    y: 111,
    left: 478,
    top: 64,
  },
  {
    country: "Spain",
    code: "ES",
    locale: "es",
    x: 373,
    y: 166,
    left: 336,
    top: 243,
  },
  {
    country: "Israel",
    code: "IL",
    locale: "he",
    x: 473,
    y: 166,
    left: 528,
    top: 220,
  },
] as const;

type Destination = (typeof destinations)[number]["locale"];

interface MailGlobeProps {
  locale: string;
  language: string;
  subject: string;
  onSelect: (locale: Destination) => void;
}

export function MailGlobe({
  locale,
  language,
  subject,
  onSelect,
}: MailGlobeProps) {
  const selected = destinations.find((item) => item.locale === locale);
  const origin = destinations[0];
  return (
    <fieldset
      className="mail-globe"
      aria-label="Choose a country to preview an email"
    >
      <div className="earth" />
      <svg viewBox="0 0 600 500" fill="none" aria-hidden="true">
        {destinations.slice(1).map(({ code, x, y }, i) => {
          const active = selected?.code === code || selected === origin;
          const path = `M${origin.x} ${origin.y} Q${270 + i * 12} ${[5, -35, 90, 40][i]} ${x} ${y}`;
          return (
            <g key={code} opacity={active ? 1 : 0.5}>
              <path
                d={path}
                stroke={active ? "#a2ffda" : "white"}
                strokeOpacity={active ? 0.95 : 0.65}
                strokeWidth={active ? 1.6 : 1}
              />
              <path
                className="signal"
                d={path}
                pathLength="100"
                stroke="white"
                strokeLinecap="round"
                strokeWidth="2"
                strokeDasharray="6 94"
                style={{ animationDelay: `-${i + 1}s` }}
              />
            </g>
          );
        })}
        {destinations.map(({ code, x, y, left, top }) => (
          <g key={code}>
            <path
              d={`M${x} ${y} L${left} ${top}`}
              stroke="#bcffdf"
              strokeOpacity=".72"
              strokeDasharray="3 3"
            />
            <circle
              cx={x}
              cy={y}
              r={selected?.code === code ? 12 : 8}
              fill="#8dffcd"
              fillOpacity=".18"
              stroke="#99ffdc"
              strokeOpacity=".55"
            />
            <circle cx={x} cy={y} r="4" fill="#acffda" className="beacon" />
          </g>
        ))}
      </svg>
      {destinations.map(({ country, code, locale: id, left, top }) => (
        <button
          key={code}
          type="button"
          aria-label={`Preview ${country} (${code})`}
          title={country}
          aria-pressed={locale === id}
          onClick={() => onSelect(id)}
          style={{ left: `${left / 6}%`, top: `${top / 5}%` }}
        >
          <Mail size={15} />
          {code}
        </button>
      ))}
      <a
        href="#email-example"
        className="globe-preview"
        aria-label={`View ${language} email and code`}
      >
        <Mail size={18} />
        <span aria-live="polite" aria-atomic="true">
          <small>
            {selected && `${selected.country} · `}
            {language}
          </small>
          <strong key={locale} lang={locale} dir="auto">
            {subject}
          </strong>
        </span>
        <ArrowDown size={15} />
      </a>
    </fieldset>
  );
}
