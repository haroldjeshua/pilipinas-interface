"use client";

const card: React.CSSProperties = {
  background: "var(--ph-surface-base)",
  border: "1px solid var(--ph-border-default)",
  borderRadius: "var(--ph-radius-lg)",
  overflow: "hidden",
};

const cardHeader: React.CSSProperties = {
  padding: "var(--ph-space-4) var(--ph-space-4) 0",
};

const cardBody: React.CSSProperties = {
  padding: "var(--ph-space-4)",
};

/* ------------------------------------------------------------------ */
/*  BarangayCard                                                      */
/* ------------------------------------------------------------------ */

export function BarangayCard() {
  return (
    <div style={card}>
      <div style={cardHeader}>
        <h3
          style={{
            color: "var(--ph-text-primary)",
            fontSize: "var(--ph-text-lg)",
            fontWeight: 600,
            margin: 0,
          }}
        >
          Barangay San Isidro
        </h3>
        <p
          style={{
            color: "var(--ph-text-secondary)",
            fontSize: "var(--ph-text-sm)",
            margin: "var(--ph-space-1) 0 0",
          }}
        >
          Los Baños, Laguna
        </p>
      </div>
      <div
        style={{
          ...cardBody,
          display: "flex",
          alignItems: "center",
          gap: "var(--ph-space-2)",
          borderTop: "1px solid var(--ph-border-subtle)",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--ph-space-1)",
            background: "var(--ph-trust-official)",
            color: "var(--ph-text-inverse)",
            padding: "var(--ph-space-1) var(--ph-space-2)",
            borderRadius: "var(--ph-radius-sm)",
            fontSize: "var(--ph-text-xs)",
            fontWeight: 600,
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Official
        </span>
        <span
          style={{
            color: "var(--ph-text-tertiary)",
            fontSize: "var(--ph-text-xs)",
          }}
        >
          Verified LGU record
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  BarangayDirectory — list of barangay cards                        */
/* ------------------------------------------------------------------ */

const barangays = [
  {
    name: "Barangay San Isidro",
    location: "Los Baños, Laguna",
    trust: "official" as const,
    population: "~4,200",
  },
  {
    name: "Barangay Poblacion",
    location: "Lipa City, Batangas",
    trust: "official" as const,
    population: "~8,100",
  },
  {
    name: "Barangay Maligaya",
    location: "Tuguegarao, Cagayan",
    trust: "pending" as const,
    population: "~2,800",
  },
  {
    name: "Barangay Mabuhay",
    location: "General Santos, South Cotabato",
    trust: "official" as const,
    population: "~5,600",
  },
];

const trustStyles: Record<string, React.CSSProperties> = {
  official: { background: "var(--ph-trust-official)", color: "var(--ph-text-inverse)" },
  pending: { background: "var(--ph-trust-pending)", color: "var(--ph-text-inverse)" },
};

const trustLabels: Record<string, string> = {
  official: "Official",
  pending: "Pending",
};

export function BarangayDirectory() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--ph-space-3)",
      }}
    >
      {barangays.map((b, i) => (
        <div key={i} style={card}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              padding: "var(--ph-space-4)",
            }}
          >
            <div>
              <h3
                style={{
                  color: "var(--ph-text-primary)",
                  fontSize: "var(--ph-text-base)",
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {b.name}
              </h3>
              <p
                style={{
                  color: "var(--ph-text-secondary)",
                  fontSize: "var(--ph-text-sm)",
                  margin: "var(--ph-space-1) 0 0",
                }}
              >
                {b.location}
              </p>
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--ph-space-1)",
                padding: "var(--ph-space-1) var(--ph-space-2)",
                borderRadius: "var(--ph-radius-sm)",
                fontSize: "var(--ph-text-xs)",
                fontWeight: 600,
                ...trustStyles[b.trust],
              }}
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {trustLabels[b.trust]}
            </span>
          </div>
          <div
            style={{
              padding: "0 var(--ph-space-4) var(--ph-space-4)",
              display: "flex",
              gap: "var(--ph-space-4)",
              fontSize: "var(--ph-text-xs)",
              color: "var(--ph-text-tertiary)",
            }}
          >
            <span>Population: {b.population}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  WeatherBulletin                                                   */
/* ------------------------------------------------------------------ */

export function WeatherBulletin() {
  return (
    <div
      style={{
        background: "var(--ph-alert-warning)",
        color: "var(--ph-alert-warning-text)",
        borderRadius: "var(--ph-radius-md)",
        padding: "var(--ph-space-4)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--ph-space-2)",
          marginBottom: "var(--ph-space-2)",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 10A6 6 0 0 0 6 10" />
          <path d="M10 14.66V18" />
          <path d="M14 14.66V18" />
          <path d="M8 14 6 10h12l-2 4" />
          <path d="M2 22h20" />
          <path d="M12 22v-4" />
        </svg>
        <strong style={{ fontSize: "var(--ph-text-sm)" }}>TYPHOON WARNING #15</strong>
      </div>
      <p
        style={{
          margin: 0,
          fontSize: "var(--ph-text-sm)",
          lineHeight: 1.5,
          opacity: 0.9,
        }}
      >
        TCWS No. 3 — Northern Luzon. Prepare emergency supplies. Evacuate if advised by local
        authorities.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  WeatherBulletinFull — bulletin with header + signal table         */
/* ------------------------------------------------------------------ */

const levels = [
  {
    signal: "TCWS No. 1",
    wind: "39–61 km/h",
    impact: "Minimal to minor threat",
    color: "var(--ph-alert-advisory)",
    textColor: "var(--ph-alert-advisory-text)",
  },
  {
    signal: "TCWS No. 2",
    wind: "62–88 km/h",
    impact: "Minor to moderate threat",
    color: "var(--ph-alert-watch)",
    textColor: "var(--ph-alert-watch-text)",
  },
  {
    signal: "TCWS No. 3",
    wind: "89–117 km/h",
    impact: "Moderate to significant threat",
    color: "var(--ph-alert-warning)",
    textColor: "var(--ph-alert-warning-text)",
  },
  {
    signal: "TCWS No. 4",
    wind: "118–184 km/h",
    impact: "Significant to severe threat",
    color: "var(--ph-alert-danger)",
    textColor: "var(--ph-alert-danger-text)",
  },
  {
    signal: "TCWS No. 5",
    wind: "185+ km/h",
    impact: "Extreme threat",
    color: "var(--ph-alert-danger)",
    textColor: "var(--ph-alert-danger-text)",
  },
];

export function WeatherBulletinFull() {
  return (
    <div
      style={{
        border: "1px solid var(--ph-border-default)",
        borderRadius: "var(--ph-radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "var(--ph-alert-danger)",
          color: "var(--ph-alert-danger-text)",
          padding: "var(--ph-space-4)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--ph-space-2)",
            marginBottom: "var(--ph-space-1)",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 10A6 6 0 0 0 6 10" />
            <path d="M10 14.66V18" />
            <path d="M14 14.66V18" />
            <path d="M8 14 6 10h12l-2 4" />
            <path d="M2 22h20" />
            <path d="M12 22v-4" />
          </svg>
          <strong style={{ fontSize: "var(--ph-text-base)" }}>TYPHOON PEPITO (KRATHON)</strong>
        </div>
        <p style={{ margin: 0, fontSize: "var(--ph-text-sm)", opacity: 0.9 }}>
          Issued: 2026-06-19 14:00 PHST · Next bulletin: 17:00 PHST
        </p>
      </div>
      <div style={{ padding: "var(--ph-space-4)" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "var(--ph-text-sm)",
          }}
        >
          <thead>
            <tr
              style={{
                color: "var(--ph-text-secondary)",
                borderBottom: "1px solid var(--ph-border-subtle)",
              }}
            >
              <th
                style={{
                  textAlign: "left",
                  padding: "var(--ph-space-2) var(--ph-space-2) var(--ph-space-2) 0",
                  fontWeight: 500,
                }}
              >
                Signal
              </th>
              <th style={{ textAlign: "left", padding: "var(--ph-space-2)", fontWeight: 500 }}>
                Wind
              </th>
              <th
                style={{
                  textAlign: "right",
                  padding: "var(--ph-space-2) 0 var(--ph-space-2) var(--ph-space-2)",
                  fontWeight: 500,
                }}
              >
                Impact
              </th>
            </tr>
          </thead>
          <tbody>
            {levels.map((l, i) => (
              <tr
                key={i}
                style={{
                  color: "var(--ph-text-primary)",
                  borderBottom:
                    i < levels.length - 1 ? "1px solid var(--ph-border-subtle)" : "none",
                }}
              >
                <td style={{ padding: "var(--ph-space-2) var(--ph-space-2) var(--ph-space-2) 0" }}>
                  <span
                    style={{
                      display: "inline-block",
                      background: l.color,
                      color: l.textColor,
                      padding: "var(--ph-space-1) var(--ph-space-2)",
                      borderRadius: "var(--ph-radius-sm)",
                      fontSize: "var(--ph-text-xs)",
                      fontWeight: 600,
                    }}
                  >
                    {l.signal}
                  </span>
                </td>
                <td style={{ padding: "var(--ph-space-2)" }}>{l.wind}</td>
                <td
                  style={{
                    textAlign: "right",
                    padding: "var(--ph-space-2) 0 var(--ph-space-2) var(--ph-space-2)",
                    color: "var(--ph-text-secondary)",
                  }}
                >
                  {l.impact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  DisasterAlertBanner — multi-level alert examples                  */
/* ------------------------------------------------------------------ */

const alertConfigs = [
  {
    level: "advisory" as const,
    title: "ADVISORY",
    message: "Low pressure area spotted east of Visayas. No immediate threat.",
    icon: "M12 9v4m0 4h.01",
  },
  {
    level: "watch" as const,
    title: "WATCH",
    message: "Tropical depression heading toward Aurora. Monitor updates.",
    icon: "M12 9v4m0 4h.01",
  },
  {
    level: "warning" as const,
    title: "WARNING",
    message: "TCWS No. 3 — Northern Luzon. Prepare emergency supplies.",
    icon: "M12 9v4m0 4h.01",
  },
  {
    level: "danger" as const,
    title: "DANGER",
    message: "Super typhoon making landfall in 6 hours. Evacuate immediately.",
    icon: "M12 9v4m0 4h.01",
  },
];

const alertColorMap: Record<string, { bg: string; text: string }> = {
  advisory: { bg: "var(--ph-alert-advisory)", text: "var(--ph-alert-advisory-text)" },
  watch: { bg: "var(--ph-alert-watch)", text: "var(--ph-alert-watch-text)" },
  warning: { bg: "var(--ph-alert-warning)", text: "var(--ph-alert-warning-text)" },
  danger: { bg: "var(--ph-alert-danger)", text: "var(--ph-alert-danger-text)" },
};

export function DisasterAlertBanner({ level = "warning" }: { level?: string }) {
  const c = alertColorMap[level] || alertColorMap.warning;
  const config = alertConfigs.find((a) => a.level === level) || alertConfigs[2];
  return (
    <div
      style={{
        background: c.bg,
        color: c.text,
        borderRadius: "var(--ph-radius-md)",
        padding: "var(--ph-space-3) var(--ph-space-4)",
        display: "flex",
        alignItems: "center",
        gap: "var(--ph-space-2)",
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ flexShrink: 0 }}
        aria-hidden="true"
      >
        <path d={config.icon} />
        <circle cx="12" cy="12" r="10" />
      </svg>
      <div>
        <strong style={{ fontSize: "var(--ph-text-xs)", display: "block" }}>{config.title}</strong>
        <p style={{ margin: 0, fontSize: "var(--ph-text-xs)", opacity: 0.9 }}>{config.message}</p>
      </div>
    </div>
  );
}

export function DisasterAlertShowcase() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--ph-space-2)" }}>
      <DisasterAlertBanner level="advisory" />
      <DisasterAlertBanner level="watch" />
      <DisasterAlertBanner level="warning" />
      <DisasterAlertBanner level="danger" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ElectionResults — ballot-style display                            */
/* ------------------------------------------------------------------ */

interface Candidate {
  name: string;
  party: string;
  votes: number;
  pct: number;
  isLeading: boolean;
}

const mockResults: Candidate[] = [
  {
    name: "Maria C. Santos",
    party: "Partido Pilipino",
    votes: 12843052,
    pct: 38.2,
    isLeading: true,
  },
  {
    name: "Jose R. Cruz",
    party: "Alyansa ng Masang Pilipino",
    votes: 9821150,
    pct: 29.1,
    isLeading: false,
  },
  {
    name: "Amanda L. Reyes",
    party: "Bagong Sigla Coalition",
    votes: 5483200,
    pct: 16.3,
    isLeading: false,
  },
  {
    name: "Carlos M. Villanueva",
    party: "United Citizens Party",
    votes: 3241800,
    pct: 9.6,
    isLeading: false,
  },
  { name: "Lisa T. Fernandez", party: "Independent", votes: 2289400, pct: 6.8, isLeading: false },
];

function fmt(n: number) {
  return n.toLocaleString("en-PH");
}

export function ElectionResults() {
  const maxVotes = Math.max(...mockResults.map((c) => c.votes));
  return (
    <div
      style={{
        border: "1px solid var(--ph-border-default)",
        borderRadius: "var(--ph-radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "var(--ph-space-4)",
          borderBottom: "1px solid var(--ph-border-subtle)",
          background: "var(--ph-surface-subtle)",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "var(--ph-text-base)",
            fontWeight: 600,
            color: "var(--ph-text-primary)",
          }}
        >
          Presidential Election
        </h3>
        <p
          style={{
            margin: "var(--ph-space-1) 0 0",
            fontSize: "var(--ph-text-xs)",
            color: "var(--ph-text-tertiary)",
          }}
        >
          95% of precincts reporting · 33,648,602 total votes
        </p>
      </div>
      <div style={{ padding: "var(--ph-space-3) var(--ph-space-4)" }}>
        {mockResults.map((c, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--ph-space-3)",
              padding: "var(--ph-space-2) 0",
              borderBottom:
                i < mockResults.length - 1 ? "1px solid var(--ph-border-subtle)" : "none",
            }}
          >
            {c.isLeading && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="var(--ph-status-success)"
                style={{ flexShrink: 0 }}
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            )}
            {!c.isLeading && <div style={{ width: 14, flexShrink: 0 }} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: "var(--ph-space-1)",
                }}
              >
                <span
                  style={{
                    color: "var(--ph-text-primary)",
                    fontSize: "var(--ph-text-sm)",
                    fontWeight: 500,
                  }}
                >
                  {c.name}
                </span>
                <span
                  style={{
                    color: "var(--ph-text-secondary)",
                    fontSize: "var(--ph-text-xs)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {fmt(c.votes)} ({c.pct}%)
                </span>
              </div>
              <div
                style={{
                  height: 6,
                  background: "var(--ph-surface-muted)",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${(c.votes / maxVotes) * 100}%`,
                    height: "100%",
                    background: c.isLeading ? "var(--ph-brand-default)" : "var(--ph-neutral-300)",
                    borderRadius: 3,
                    transition: "width var(--ph-duration-slow) var(--ph-easing-default)",
                  }}
                />
              </div>
              <span style={{ color: "var(--ph-text-tertiary)", fontSize: "var(--ph-text-xs)" }}>
                {c.party}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ServiceStatus / ServiceStatusDashboard                             */
/* ------------------------------------------------------------------ */

type ServiceStatusIndicator = "success" | "warning" | "error";

function statusDotColor(status: ServiceStatusIndicator) {
  switch (status) {
    case "success":
      return "var(--ph-status-success)";
    case "warning":
      return "var(--ph-status-warning)";
    case "error":
      return "var(--ph-status-error)";
  }
}

const statusLabel: Record<ServiceStatusIndicator, string> = {
  success: "Available",
  warning: "Limited",
  error: "Unavailable",
};

export function ServiceStatus({ status = "success" }: { status?: ServiceStatusIndicator }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--ph-space-2)",
        background: "var(--ph-surface-subtle)",
        border: "1px solid var(--ph-border-default)",
        borderRadius: "var(--ph-radius-md)",
        padding: "var(--ph-space-2) var(--ph-space-3)",
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: statusDotColor(status),
          flexShrink: 0,
        }}
      />
      <span style={{ color: "var(--ph-text-primary)", fontSize: "var(--ph-text-sm)" }}>
        Passport Renewal — <strong>{statusLabel[status]}</strong>
      </span>
    </div>
  );
}

const services: { name: string; status: ServiceStatusIndicator }[] = [
  { name: "Passport Renewal", status: "success" },
  { name: "National ID Registration", status: "success" },
  { name: "Birth Certificate Request", status: "warning" },
  { name: "Driver's License Renewal", status: "error" },
  { name: "Business Permit Application", status: "success" },
];

export function ServiceStatusDashboard() {
  return (
    <div
      style={{
        border: "1px solid var(--ph-border-default)",
        borderRadius: "var(--ph-radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "var(--ph-space-3) var(--ph-space-4)",
          borderBottom: "1px solid var(--ph-border-subtle)",
          background: "var(--ph-surface-subtle)",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "var(--ph-text-sm)",
            fontWeight: 600,
            color: "var(--ph-text-primary)",
          }}
        >
          Government Service Status
        </h3>
      </div>
      <div style={{ padding: "var(--ph-space-3) var(--ph-space-4)" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--ph-space-2)",
          }}
        >
          {services.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--ph-space-2)",
                padding: "var(--ph-space-2) 0",
                borderBottom:
                  i < services.length - 1 ? "1px solid var(--ph-border-subtle)" : "none",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: statusDotColor(s.status),
                  flexShrink: 0,
                }}
              />
              <span
                style={{ color: "var(--ph-text-primary)", fontSize: "var(--ph-text-sm)", flex: 1 }}
              >
                {s.name}
              </span>
              <span
                style={{
                  fontSize: "var(--ph-text-xs)",
                  color:
                    s.status === "success"
                      ? "var(--ph-status-success-text)"
                      : s.status === "warning"
                        ? "var(--ph-status-warning-text)"
                        : "var(--ph-status-error-text)",
                  fontWeight: 500,
                }}
              >
                {statusLabel[s.status]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  GovernmentIdInput                                                 */
/* ------------------------------------------------------------------ */

export function GovernmentIdInput() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--ph-space-1)",
        maxWidth: 320,
      }}
    >
      <label
        style={{
          color: "var(--ph-text-primary)",
          fontSize: "var(--ph-text-sm)",
          fontWeight: 500,
        }}
      >
        Government ID Type
      </label>
      <select
        defaultValue=""
        style={{
          background: "var(--ph-surface-base)",
          border: "1px solid var(--ph-border-default)",
          borderRadius: "var(--ph-radius-md)",
          padding: "var(--ph-space-2) var(--ph-space-3)",
          fontSize: "var(--ph-text-sm)",
          color: "var(--ph-text-primary)",
          fontFamily: "var(--ph-font-family)",
          outline: "none",
        }}
        className="focus-visible:ring-2 focus-visible:ring-[var(--ph-border-focus)] focus-visible:ring-offset-1 focus-visible:border-[var(--ph-border-focus)]"
      >
        <option value="" disabled>
          — Select ID type —
        </option>
        <option value="drivers-license">Driver&apos;s License</option>
        <option value="passport">Passport</option>
        <option value="umid">UMID</option>
        <option value="philhealth">PhilHealth</option>
        <option value="national-id">National ID</option>
      </select>
      <p
        style={{
          color: "var(--ph-text-tertiary)",
          fontSize: "var(--ph-text-xs)",
          margin: 0,
        }}
      >
        Select the type of government-issued ID you will upload.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TransportationSchedule — route/schedule card                      */
/* ------------------------------------------------------------------ */

interface Trip {
  route: string;
  origin: string;
  destination: string;
  departure: string;
  arrival: string;
  status: "on-time" | "delayed" | "cancelled";
}

const mockTrips: Trip[] = [
  {
    route: "MRT-3",
    origin: "North Avenue",
    destination: "Taft Avenue",
    departure: "06:30",
    arrival: "07:15",
    status: "on-time",
  },
  {
    route: "LRT-1",
    origin: "Roosevelt",
    destination: "Baclaran",
    departure: "07:00",
    arrival: "07:45",
    status: "on-time",
  },
  {
    route: "LRT-2",
    origin: "Recto",
    destination: "Antipolo",
    departure: "06:45",
    arrival: "07:30",
    status: "delayed",
  },
  {
    route: "PNR",
    origin: "Tutuban",
    destination: "Alabang",
    departure: "06:15",
    arrival: "07:50",
    status: "cancelled",
  },
];

const tripStatusColor: Record<string, string> = {
  "on-time": "var(--ph-status-success)",
  delayed: "var(--ph-status-warning)",
  cancelled: "var(--ph-status-error)",
};

const tripStatusLabel: Record<string, string> = {
  "on-time": "On Time",
  delayed: "Delayed",
  cancelled: "Cancelled",
};

export function TransportationSchedule() {
  return (
    <div
      style={{
        border: "1px solid var(--ph-border-default)",
        borderRadius: "var(--ph-radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "var(--ph-space-3) var(--ph-space-4)",
          borderBottom: "1px solid var(--ph-border-subtle)",
          background: "var(--ph-surface-subtle)",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "var(--ph-text-sm)",
            fontWeight: 600,
            color: "var(--ph-text-primary)",
          }}
        >
          Metro Manila Train Schedule
        </h3>
        <p
          style={{
            margin: "var(--ph-space-1) 0 0",
            fontSize: "var(--ph-text-xs)",
            color: "var(--ph-text-tertiary)",
          }}
        >
          As of 06:00 AM · Weekday schedule
        </p>
      </div>
      <div style={{ padding: "var(--ph-space-2) var(--ph-space-4)" }}>
        {mockTrips.map((t, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--ph-space-3)",
              padding: "var(--ph-space-3) 0",
              borderBottom: i < mockTrips.length - 1 ? "1px solid var(--ph-border-subtle)" : "none",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: "var(--ph-text-sm)",
                color: "var(--ph-brand-default)",
                minWidth: 56,
              }}
            >
              {t.route}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span style={{ color: "var(--ph-text-primary)", fontSize: "var(--ph-text-sm)" }}>
                {t.origin} → {t.destination}
              </span>
              <span
                style={{
                  color: "var(--ph-text-tertiary)",
                  fontSize: "var(--ph-text-xs)",
                  display: "block",
                }}
              >
                {t.departure} – {t.arrival}
              </span>
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--ph-space-1)",
                fontSize: "var(--ph-text-xs)",
                fontWeight: 500,
                color: tripStatusColor[t.status],
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: tripStatusColor[t.status],
                }}
              />
              {tripStatusLabel[t.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ShowcaseWrapper                                                    */
/* ------------------------------------------------------------------ */

const showcaseBox: React.CSSProperties = {
  background: "var(--ph-surface-subtle)",
  border: "1px solid var(--ph-border-default)",
  borderRadius: "var(--ph-radius-lg)",
  padding: "var(--ph-space-6)",
};

export function ShowcaseWrapper({ children }: { children: React.ReactNode }) {
  return <div style={showcaseBox}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/*  ThemePreview — scoped sector theme preview for docs                */
/* ------------------------------------------------------------------ */

type SectorThemeName = "agriculture" | "healthcare" | "education";

const sectorLabels: Record<SectorThemeName, string> = {
  agriculture: "Agriculture",
  healthcare: "Healthcare",
  education: "Education",
};

const chipBase: React.CSSProperties = {
  fontSize: "var(--ph-text-xs)",
  fontWeight: 500,
  padding: "var(--ph-space-1) var(--ph-space-2)",
  borderRadius: "var(--ph-radius-sm)",
};

export function ThemePreview({
  theme,
  children,
}: {
  theme: SectorThemeName;
  children: React.ReactNode;
}) {
  return (
    <div
      data-ph-theme={theme}
      style={{
        border: "2px solid var(--ph-brand-default, var(--ph-border-default))",
        borderRadius: "var(--ph-radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--ph-space-2)",
          padding: "var(--ph-space-2) var(--ph-space-3)",
          background: "var(--ph-brand-muted, var(--ph-surface-subtle))",
          borderBottom: "1px solid var(--ph-border-default)",
        }}
      >
        <span
          style={{
            ...chipBase,
            background: "var(--ph-brand-default)",
            color: "var(--ph-text-inverse)",
          }}
        >
          {sectorLabels[theme]}
        </span>
        <span style={{ ...chipBase, color: "var(--ph-brand-text, var(--ph-text-tertiary))" }}>
          {theme}
        </span>
      </div>
      <div style={{ padding: "var(--ph-space-4)" }}>{children}</div>
    </div>
  );
}
