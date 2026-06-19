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
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10A6 6 0 0 0 6 10" />
          <path d="M10 14.66V18" />
          <path d="M14 14.66V18" />
          <path d="M8 14 6 10h12l-2 4" />
          <path d="M2 22h20" />
          <path d="M12 22v-4" />
        </svg>
        <strong style={{ fontSize: "var(--ph-text-sm)" }}>
          TYPHOON WARNING #15
        </strong>
      </div>
      <p
        style={{
          margin: 0,
          fontSize: "var(--ph-text-sm)",
          lineHeight: 1.5,
          opacity: 0.9,
        }}
      >
        Signal No. 3 — Northern Luzon. Prepare emergency supplies.
        Evacuate if advised by local authorities.
      </p>
    </div>
  );
}

type ServiceStatusIndicator = "success" | "warning" | "error";

function statusDotColor(status: ServiceStatusIndicator) {
  switch (status) {
    case "success": return "var(--ph-status-success)";
    case "warning": return "var(--ph-status-warning)";
    case "error": return "var(--ph-status-error)";
  }
}

export function ServiceStatus({ status = "success" }: { status?: ServiceStatusIndicator }) {
  const statusLabels: Record<ServiceStatusIndicator, string> = {
    success: "Available",
    warning: "Limited",
    error: "Unavailable",
  };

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
        Passport Renewal — <strong>{statusLabels[status]}</strong>
      </span>
    </div>
  );
}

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
          transition: "border-color var(--ph-duration-fast) var(--ph-easing-default)",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--ph-border-focus)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "var(--ph-border-default)";
        }}
      >
        <option value="" disabled>— Select ID type —</option>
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

const showcaseBox: React.CSSProperties = {
  background: "var(--ph-surface-subtle)",
  border: "1px solid var(--ph-border-default)",
  borderRadius: "var(--ph-radius-lg)",
  padding: "var(--ph-space-6)",
};

export function ShowcaseWrapper({ children }: { children: React.ReactNode }) {
  return <div style={showcaseBox}>{children}</div>;
}
