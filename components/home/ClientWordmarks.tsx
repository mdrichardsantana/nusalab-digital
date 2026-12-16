interface FictionalClient {
  readonly id: string;
  readonly name: string;
  readonly wordmark: React.ReactNode;
}

const FICTIONAL_CLIENTS: readonly FictionalClient[] = [
  {
    id: "dompetkita",
    name: "DompetKita",
    wordmark: (
      <svg
        viewBox="0 0 156 32"
        className="h-7 w-auto text-foreground"
        role="img"
        aria-label="Wordmark fiktif DompetKita"
      >
        <rect
          x="2"
          y="6"
          width="20"
          height="20"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <circle cx="15" cy="16" r="2.5" className="fill-accent" />
        <text
          x="30"
          y="21"
          fill="currentColor"
          fontSize="15"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          DompetKita
        </text>
      </svg>
    ),
  },
  {
    id: "kirimcepat",
    name: "KirimCepat",
    wordmark: (
      <svg
        viewBox="0 0 152 32"
        className="h-7 w-auto text-foreground"
        role="img"
        aria-label="Wordmark fiktif KirimCepat"
      >
        <path
          d="M3 11h14l4 5-4 5H3l4-5-4-5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text
          x="29"
          y="21"
          fill="currentColor"
          fontSize="15"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          KirimCepat
        </text>
      </svg>
    ),
  },
  {
    id: "tenun-senja",
    name: "Tenun Senja",
    wordmark: (
      <svg
        viewBox="0 0 156 32"
        className="h-7 w-auto text-foreground"
        role="img"
        aria-label="Wordmark fiktif Tenun Senja"
      >
        <path
          d="M4 22c4-8 12-8 16 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="11" r="3" className="fill-accent" />
        <text
          x="28"
          y="21"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          letterSpacing="-0.01em"
        >
          Tenun Senja
        </text>
      </svg>
    ),
  },
  {
    id: "binatani",
    name: "BinaTani",
    wordmark: (
      <svg
        viewBox="0 0 132 32"
        className="h-7 w-auto text-foreground"
        role="img"
        aria-label="Wordmark fiktif BinaTani"
      >
        <path
          d="M5 22V12c0-3 3-5 7-5 0 4-2 7-7 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 22v-7c3 0 6-2 6-6-4 0-6 2-6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="26"
          y="21"
          fill="currentColor"
          fontSize="15"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          BinaTani
        </text>
      </svg>
    ),
  },
  {
    id: "lokaruang",
    name: "LokaRuang",
    wordmark: (
      <svg
        viewBox="0 0 148 32"
        className="h-7 w-auto text-foreground"
        role="img"
        aria-label="Wordmark fiktif LokaRuang"
      >
        <rect
          x="3"
          y="7"
          width="8"
          height="18"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="14"
          y="13"
          width="8"
          height="12"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text
          x="30"
          y="21"
          fill="currentColor"
          fontSize="15"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          LokaRuang
        </text>
      </svg>
    ),
  },
  {
    id: "kopisore",
    name: "KopiSore",
    wordmark: (
      <svg
        viewBox="0 0 136 32"
        className="h-7 w-auto text-foreground"
        role="img"
        aria-label="Wordmark fiktif KopiSore"
      >
        <circle
          cx="12"
          cy="16"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M9 11c2 3 4 7 6 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="28"
          y="21"
          fill="currentColor"
          fontSize="15"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          KopiSore
        </text>
      </svg>
    ),
  },
];

export function ClientWordmarks() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="border-y border-border bg-background py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6 lg:px-8">
        <p id="clients-heading" className="text-xs font-medium text-muted">
          Contoh brand fiktif dalam portofolio (ilustrasi)
        </p>

        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {FICTIONAL_CLIENTS.map((client) => (
            <li
              key={client.id}
              className="flex items-center justify-start opacity-85"
            >
              {client.wordmark}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
