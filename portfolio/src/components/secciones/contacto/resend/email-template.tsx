interface EmailTemplateProps {
  name: string;
  email: string;
  message: string;
}

// Email clients ignore CSS variables and stylesheets, so the brand palette
// from globals.css (--pv-*) is repeated here as plain hex values.
const brand = {
  background: "#f7e9ee", // --pv-rose-50
  border: "#f4c2d3", // --pv-rose-200
  accent: "#e47fa3", // --pv-rose-400
  title: "#8c344e", // --pv-wine
  text: "#1a0b11", // --pv-ink
  muted: "#6b4a57",
};

const serif = "Georgia, 'Times New Roman', serif";
const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const label = {
  margin: "0 0 4px",
  fontFamily: sans,
  fontSize: "11px",
  fontWeight: 700,
  letterSpacing: "0.18em",
  textTransform: "uppercase" as const,
  color: brand.title,
};

export function EmailTemplate({ name, email, message }: EmailTemplateProps) {
  return (
    <div
      style={{
        backgroundColor: brand.background,
        padding: "32px 16px",
        fontFamily: sans,
        color: brand.text,
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          border: `1px solid ${brand.border}`,
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <div style={{ height: "6px", backgroundColor: brand.accent }} />
        <div style={{ padding: "28px 28px 32px" }}>
          <p style={{ ...label, color: brand.accent }}>Portfolio · Contacto</p>
          <h1
            style={{
              margin: "0 0 24px",
              fontFamily: serif,
              fontSize: "28px",
              lineHeight: 1.2,
              fontWeight: 700,
              color: brand.title,
            }}
          >
            Nuevo mensaje de contacto
          </h1>

          <p style={label}>Nombre</p>
          <p style={{ margin: "0 0 18px", fontSize: "16px", lineHeight: 1.5 }}>{name}</p>

          <p style={label}>Email</p>
          <p style={{ margin: "0 0 18px", fontSize: "16px", lineHeight: 1.5 }}>
            <a href={`mailto:${email}`} style={{ color: brand.title }}>
              {email}
            </a>
          </p>

          <p style={label}>Mensaje</p>
          <div
            style={{
              margin: "0 0 24px",
              padding: "14px 16px",
              borderLeft: `3px solid ${brand.accent}`,
              backgroundColor: brand.background,
              fontSize: "16px",
              lineHeight: 1.65,
              whiteSpace: "pre-wrap",
            }}
          >
            {message}
          </div>

          <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.5, color: brand.muted }}>
            Respondé a este email para contestarle directamente a {name}.
          </p>
        </div>
      </div>
    </div>
  );
}
