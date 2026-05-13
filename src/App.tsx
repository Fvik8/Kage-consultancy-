import { useState } from "react";

const palette = {
  navy: "#1B2E4B",
  navyLight: "#243A5E",
  sage: "#7A9E87",
  sageMid: "#A8C4B0",
  sageLight: "#D4E8DA",
  warmGray: "#8A8070",
  warmGrayLight: "#F2EDE8",
  cream: "#FAF7F2",
  gold: "#C4962A",
  goldLight: "#F0D89A",
  white: "#FFFFFF",
  text: "#2C2C2C",
  textMid: "#5A5A5A",
};

const Section = ({ id, title, icon, children, accent }) => {
  const [open, setOpen] = useState(true);
  return (
    <div
      id={id}
      style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 24px rgba(27,46,75,0.07)",
        marginBottom: 32,
        overflow: "hidden",
        border: `1.5px solid ${accent || palette.sageLight}`,
      }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "24px 32px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          textAlign: "left",
          background: accent
            ? `linear-gradient(90deg, ${accent}18, transparent)`
            : `linear-gradient(90deg, ${palette.sageLight}60, transparent)`,
        }}
      >
        <span style={{ fontSize: 28 }}>{icon}</span>
        <span
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 20,
            fontWeight: 700,
            color: palette.navy,
            flex: 1,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: 20,
            color: palette.warmGray,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
          }}
        >
          ▾
        </span>
      </button>
      {open && <div style={{ padding: "8px 32px 32px" }}>{children}</div>}
    </div>
  );
};

const Tag = ({ children, color }) => (
  <span
    style={{
      display: "inline-block",
      background: color || palette.sageLight,
      color: palette.navy,
      borderRadius: 20,
      padding: "3px 14px",
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: "0.05em",
      marginRight: 6,
      marginBottom: 6,
      fontFamily: "Montserrat, sans-serif",
    }}
  >
    {children}
  </span>
);

const Swatch = ({ hex, name, role }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 10,
        background: hex,
        border: "1.5px solid rgba(0,0,0,0.08)",
        flexShrink: 0,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    />
    <div>
      <div
        style={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 700,
          fontSize: 14,
          color: palette.navy,
        }}
      >
        {name}
      </div>
      <div style={{ fontFamily: "monospace", fontSize: 12, color: palette.warmGray }}>
        {hex}
      </div>
      <div style={{ fontSize: 12, color: palette.textMid, fontFamily: "Open Sans, sans-serif" }}>
        {role}
      </div>
    </div>
  </div>
);

const Keyword = ({ kw, intent, volume }) => (
  <div
    style={{
      background: palette.warmGrayLight,
      borderRadius: 10,
      padding: "14px 18px",
      marginBottom: 10,
      borderLeft: `4px solid ${palette.sage}`,
    }}
  >
    <div
      style={{
        fontFamily: "Montserrat, sans-serif",
        fontWeight: 700,
        fontSize: 14,
        color: palette.navy,
        marginBottom: 4,
      }}
    >
      "{kw}"
    </div>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Tag color={palette.goldLight}>🎯 {intent}</Tag>
      <Tag color={palette.sageMid + "66"}>📊 {volume}</Tag>
    </div>
  </div>
);

const ServiceCard = ({ icon, title, desc, includes }) => (
  <div
    style={{
      background: `linear-gradient(135deg, ${palette.cream}, #fff)`,
      border: `1.5px solid ${palette.sageLight}`,
      borderRadius: 14,
      padding: "24px",
      flex: "1 1 220px",
      minWidth: 0,
    }}
  >
    <div style={{ fontSize: 36, marginBottom: 10 }}>{icon}</div>
    <div
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 17,
        fontWeight: 700,
        color: palette.navy,
        marginBottom: 8,
      }}
    >
      {title}
    </div>
    <div
      style={{
        fontFamily: "Open Sans, sans-serif",
        fontSize: 13.5,
        color: palette.textMid,
        marginBottom: 12,
        lineHeight: 1.6,
      }}
    >
      {desc}
    </div>
    <ul style={{ margin: 0, paddingLeft: 18 }}>
      {includes.map((item, i) => (
        <li
          key={i}
          style={{
            fontFamily: "Open Sans, sans-serif",
            fontSize: 12.5,
            color: palette.text,
            marginBottom: 4,
            lineHeight: 1.5,
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const BlogCard = ({ num, title, why, tags }) => (
  <div
    style={{
      background: "#fff",
      border: `1.5px solid ${palette.sageLight}`,
      borderRadius: 12,
      padding: "20px 22px",
      marginBottom: 12,
      display: "flex",
      gap: 18,
      alignItems: "flex-start",
    }}
  >
    <div
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 32,
        fontWeight: 900,
        color: palette.sageLight,
        lineHeight: 1,
        flexShrink: 0,
        minWidth: 36,
      }}
    >
      {num}
    </div>
    <div>
      <div
        style={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 700,
          fontSize: 14,
          color: palette.navy,
          marginBottom: 6,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: "Open Sans, sans-serif",
          fontSize: 12.5,
          color: palette.textMid,
          marginBottom: 8,
          lineHeight: 1.6,
        }}
      >
        {why}
      </div>
      <div>{tags.map((t, i) => <Tag key={i}>{t}</Tag>)}</div>
    </div>
  </div>
);

const Note = ({ children, type }) => {
  const styles = {
    tip: { bg: "#EAF4ED", border: palette.sage, icon: "💡" },
    warn: { bg: "#FFF8E7", border: palette.gold, icon: "⚠️" },
    info: { bg: "#EAF0FA", border: palette.navy, icon: "ℹ️" },
  };
  const s = styles[type] || styles.info;
  return (
    <div
      style={{
        background: s.bg,
        borderLeft: `4px solid ${s.border}`,
        borderRadius: "0 10px 10px 0",
        padding: "12px 16px",
        marginTop: 16,
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
      }}
    >
      <span style={{ fontSize: 16, flexShrink: 0 }}>{s.icon}</span>
      <span
        style={{
          fontFamily: "Open Sans, sans-serif",
          fontSize: 13,
          color: palette.text,
          lineHeight: 1.6,
        }}
      >
        {children}
      </span>
    </div>
  );
};

const MetaBox = ({ label, content, chars, limit }) => (
  <div
    style={{
      background: palette.warmGrayLight,
      borderRadius: 10,
      padding: "16px 18px",
      marginBottom: 12,
    }}
  >
    <div
      style={{
        fontFamily: "Montserrat, sans-serif",
        fontSize: 11,
        fontWeight: 700,
        color: palette.warmGray,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: 6,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontFamily: "Open Sans, sans-serif",
        fontSize: 14,
        color: palette.navy,
        lineHeight: 1.5,
        marginBottom: 8,
      }}
    >
      {content}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div
        style={{
          height: 4,
          borderRadius: 2,
          background: palette.sageLight,
          flex: 1,
          marginRight: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.min((chars / limit) * 100, 100)}%`,
            background:
              chars / limit > 0.9 ? palette.gold : chars / limit > 1 ? "#E05252" : palette.sage,
            borderRadius: 2,
            transition: "width 0.3s",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: "monospace",
          fontSize: 12,
          color: chars > limit ? "#E05252" : palette.sage,
          fontWeight: 700,
        }}
      >
        {chars}/{limit}
      </span>
    </div>
  </div>
);

export default function Blueprint() {
  const navItems = [
    { id: "brand", label: "Brand & Visual" },
    { id: "architecture", label: "Site Architecture" },
    { id: "seo", label: "Local SEO" },
    { id: "technical", label: "Technical UI" },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(160deg, ${palette.cream} 0%, #EFF4F0 100%)`,
        fontFamily: "Open Sans, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${palette.navy} 0%, ${palette.navyLight} 100%)`,
          padding: "48px 40px 36px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative circles */}
        {[
          { size: 200, top: -60, right: -40, opacity: 0.06 },
          { size: 120, top: 20, right: 180, opacity: 0.04 },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: c.size,
              height: c.size,
              borderRadius: "50%",
              border: `1.5px solid rgba(255,255,255,${c.opacity * 6})`,
              top: c.top,
              right: c.right,
              background: `rgba(122,158,135,${c.opacity})`,
              pointerEvents: "none",
            }}
          />
        ))}

        <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div
              style={{
                background: palette.sage,
                borderRadius: 8,
                padding: "6px 12px",
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Website Blueprint
            </div>
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                color: "rgba(255,255,255,0.5)",
                letterSpacing: "0.08em",
              }}
            >
              UX/UI + SEO Strategy · 2025
            </div>
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 38,
              fontWeight: 900,
              color: "#fff",
              margin: "0 0 8px",
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
            }}
          >
            Kage Consultancy
          </h1>
          <p
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 15,
              color: palette.sageMid,
              margin: "0 0 32px",
              fontWeight: 500,
            }}
          >
            Alaska Special Education Advocacy · Comprehensive Design & Content Strategy
          </p>

          {/* Nav pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1.5px solid rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.85)",
                  borderRadius: 24,
                  padding: "7px 18px",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(122,158,135,0.3)";
                  e.target.style.borderColor = palette.sage;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255,255,255,0.08)";
                  e.target.style.borderColor = "rgba(255,255,255,0.15)";
                }}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* SECTION 1: BRAND & VISUAL */}
        <Section id="brand" title="01 · Brand & Visual Strategy — The 'Safe Harbor' Aesthetic" icon="🎨" accent={palette.sage}>

          <p style={{ fontFamily: "Open Sans, sans-serif", fontSize: 14, color: palette.textMid, lineHeight: 1.7, marginBottom: 24 }}>
            The visual identity must communicate one feeling above all else: <strong style={{ color: palette.navy }}>safe competence</strong>. Parents arrive overwhelmed; the design must immediately lower their cortisol and raise their confidence that they've found the right guide.
          </p>

          {/* Color Palette */}
          <div
            style={{
              background: palette.warmGrayLight,
              borderRadius: 12,
              padding: "24px",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: palette.navy,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              🎨 Official Color Palette
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 4 }}>
              <Swatch hex="#1B2E4B" name="Deep Navy" role="Authority · Primary CTA · Headers" />
              <Swatch hex="#7A9E87" name="Soft Sage" role="Growth · Accents · Hover States" />
              <Swatch hex="#F2EDE8" name="Warm Gray" role="Balance · Backgrounds · Card fills" />
              <Swatch hex="#FAF7F2" name="Parchment Cream" role="Page backgrounds · Section dividers" />
              <Swatch hex="#C4962A" name="Quiet Gold" role="Trust signals · Badge highlights" />
              <Swatch hex="#A8C4B0" name="Mist Sage" role="Soft dividers · Tag backgrounds" />
            </div>
          </div>

          {/* Full palette strip */}
          <div style={{ display: "flex", height: 16, borderRadius: 8, overflow: "hidden", marginBottom: 24 }}>
            {["#1B2E4B", "#7A9E87", "#A8C4B0", "#D4E8DA", "#F2EDE8", "#FAF7F2", "#C4962A", "#F0D89A"].map((c) => (
              <div key={c} style={{ flex: 1, background: c }} title={c} />
            ))}
          </div>

          {/* Typography */}
          <div
            style={{
              background: palette.cream,
              borderRadius: 12,
              padding: "24px",
              marginBottom: 24,
              border: `1px solid ${palette.sageLight}`,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: palette.navy,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              🔤 Typography System
            </div>

            {[
              {
                role: "Display / Hero Headings",
                font: "Playfair Display",
                weight: "700–900",
                size: "40–64px",
                why: "Conveys timeless authority and warmth. Widely used in legal/advocacy contexts. Signals expertise without aggression.",
                sample: "Your Child Deserves a Champion",
                sampleStyle: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 800, color: palette.navy },
              },
              {
                role: "Section Headers / Navigation",
                font: "Montserrat",
                weight: "600–700",
                size: "14–22px",
                why: "Clean, modern, highly legible at small sizes. WCAG AA compliant at all recommended sizes. Works perfectly for nav and labels.",
                sample: "Our Services · About Kage · Book a Consultation",
                sampleStyle: { fontFamily: "Montserrat, sans-serif", fontSize: 15, fontWeight: 700, color: palette.navy, letterSpacing: "0.04em" },
              },
              {
                role: "Body Copy / Paragraphs",
                font: "Open Sans",
                weight: "400–600",
                size: "15–17px",
                why: "Optimized for screen readability, especially at body sizes. Recommended by accessibility guides for neurodivergent readers — critical for this audience.",
                sample: "We translate complex IEP documents into clear, actionable steps — so you can advocate for your child with confidence.",
                sampleStyle: { fontFamily: "Open Sans, sans-serif", fontSize: 15, color: palette.textMid, lineHeight: 1.8 },
              },
              {
                role: "Labels / Badges / CTAs",
                font: "Montserrat",
                weight: "700",
                size: "11–13px",
                why: "All-caps Montserrat at tight letter-spacing creates high-contrast, scannable UI elements that guide the eye through the page hierarchy.",
                sample: "BOOK A CONSULTATION · ALASKA CERTIFIED",
                sampleStyle: { fontFamily: "Montserrat, sans-serif", fontSize: 12, fontWeight: 700, color: palette.sage, letterSpacing: "0.12em", textTransform: "uppercase" },
              },
            ].map((t, i) => (
              <div key={i} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: i < 3 ? `1px solid ${palette.sageLight}` : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, marginBottom: 6 }}>
                  <Tag color={palette.goldLight}>{t.role}</Tag>
                  <div style={{ fontFamily: "monospace", fontSize: 12, color: palette.warmGray }}>
                    {t.font} · {t.weight} · {t.size}
                  </div>
                </div>
                <div style={t.sampleStyle}>{t.sample}</div>
                <div style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12, color: palette.textMid, marginTop: 6, fontStyle: "italic" }}>
                  → {t.why}
                </div>
              </div>
            ))}
          </div>

          <Note type="tip">
            <strong>WCAG Compliance:</strong> Ensure a minimum contrast ratio of 4.5:1 for body text. Deep Navy (#1B2E4B) on Cream (#FAF7F2) achieves 12.4:1 — exceeding AAA standards. Use this pairing for all critical text. Avoid placing Soft Sage on white for body text; reserve it for decorative and large-format uses only.
          </Note>
        </Section>

        {/* SECTION 2: SITE ARCHITECTURE */}
        <Section id="architecture" title="02 · Site Architecture & High-Conversion Copy" icon="🏗️" accent={palette.navy + "40"}>

          <p style={{ fontFamily: "Open Sans, sans-serif", fontSize: 14, color: palette.textMid, lineHeight: 1.7, marginBottom: 28 }}>
            Every section is engineered around one conversion goal: moving a stressed parent from <em>"I found this site"</em> to <em>"I'm booking a consultation."</em> Each section reduces a specific objection.
          </p>

          {/* Hero Section */}
          <div
            style={{
              background: `linear-gradient(135deg, ${palette.navy}, ${palette.navyLight})`,
              borderRadius: 14,
              padding: "32px",
              marginBottom: 24,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: `${palette.sage}20` }} />
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: palette.sage,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              🖥️ Hero Section · Above the Fold
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 30,
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1.2,
                marginBottom: 16,
              }}
            >
              From Confusion to Confidence —<br />
              <span style={{ color: palette.sageMid }}>Expert IEP Advocacy</span> for Alaska Families
            </div>
            <div
              style={{
                fontFamily: "Open Sans, sans-serif",
                fontSize: 15,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.7,
                marginBottom: 24,
                maxWidth: 540,
              }}
            >
              The IEP process can feel like navigating a maze alone. Kage Consultancy brings 20+ years of Alaska school leadership to your side — so your child's needs are finally heard, understood, and met.
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div
                style={{
                  background: palette.sage,
                  color: "#fff",
                  borderRadius: 8,
                  padding: "12px 24px",
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                }}
              >
                Book a Free Consultation →
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.85)",
                  borderRadius: 8,
                  padding: "12px 24px",
                  border: "1.5px solid rgba(255,255,255,0.2)",
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                View Our Services
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 24, flexWrap: "wrap" }}>
              {["20+ Years Experience", "Alaska Licensed", "Former Principal"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: palette.gold, fontSize: 14 }}>✦</span>
                  <span style={{ fontFamily: "Montserrat, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>
                    {t}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* About Bio */}
          <div
            style={{
              background: palette.warmGrayLight,
              borderRadius: 14,
              padding: "28px 32px",
              marginBottom: 24,
              borderLeft: `5px solid ${palette.gold}`,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: palette.gold,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              📖 About Section · "The Principal's Edge"
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 22,
                fontWeight: 800,
                color: palette.navy,
                marginBottom: 14,
              }}
            >
              The Principal's Edge: Alaska's Insider Advocate
            </div>
            <div
              style={{
                fontFamily: "Open Sans, sans-serif",
                fontSize: 14.5,
                color: palette.text,
                lineHeight: 1.85,
                borderLeft: `2px solid ${palette.sageMid}`,
                paddingLeft: 18,
                marginBottom: 14,
                fontStyle: "italic",
              }}
            >
              "I've sat on both sides of the IEP table — first as a Special Education teacher building individualized plans, and then as a Principal watching how those decisions shaped real children's lives. That experience taught me what works, what doesn't, and what families deserve to know."
            </div>
            <div
              style={{
                fontFamily: "Open Sans, sans-serif",
                fontSize: 14,
                color: palette.textMid,
                lineHeight: 1.8,
              }}
            >
              With over 20 years embedded in Alaska's public school system — from the classroom to the principal's office — the founder of Kage Consultancy brings an unmatched "insider's map" to every family she serves. She knows how school districts think, how IEP meetings are structured, and exactly which questions unlock the services your child is legally entitled to.
              <br /><br />
              Based in Alaska and deeply rooted in its communities, Kage Consultancy was built on a single belief: <strong style={{ color: palette.navy }}>every child deserves an advocate who speaks the language of the system.</strong>
            </div>
            <Note type="tip">
              ≈ 148 words. This bio strategically frames the founder's school-side experience as a benefit to the parent ("insider perspective"), not just a credential. The opening quote humanizes without oversharing.
            </Note>
          </div>

          {/* Services Grid */}
          <div style={{ marginBottom: 24 }}>
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: palette.warmGray,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              ⚙️ Services Grid · 3 Core Blocks
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <ServiceCard
                icon="📋"
                title="IEP Representation"
                desc="Attend, prepare, and advocate in IEP meetings so no detail slips through the cracks — and your child's plan truly reflects their needs."
                includes={[
                  "Pre-meeting document review",
                  "Side-by-side meeting attendance",
                  "Goal & accommodation analysis",
                  "Post-meeting action plan",
                ]}
              />
              <ServiceCard
                icon="🎓"
                title="Educational Consultation"
                desc="One-on-one sessions to decode evaluations, placement decisions, and your rights under IDEA — in plain language, not legalese."
                includes={[
                  "Evaluation results interpretation",
                  "Placement & LRE guidance",
                  "IDEA rights walkthrough",
                  "Ongoing email support",
                ]}
              />
              <ServiceCard
                icon="🤝"
                title="School Advocacy Support"
                desc="When communication with the school breaks down, we step in to facilitate, mediate, and restore a productive partnership for your child."
                includes={[
                  "Dispute navigation",
                  "Written correspondence drafting",
                  "504 plan review",
                  "District communication support",
                ]}
              />
            </div>
          </div>

          {/* Trust Signals */}
          <div
            style={{
              background: "#fff",
              border: `1.5px solid ${palette.sageLight}`,
              borderRadius: 12,
              padding: "24px",
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: palette.warmGray,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              🏅 Trust Signals · Placement Strategy
            </div>
            {[
              {
                where: "Below Hero (immediately)",
                what: "3-stat bar: '20+ Years Experience · 100+ Families Supported · Alaska-Based & Locally Trusted'",
                why: "Addresses the first objection ('Is this person credible?') within 3 seconds of landing.",
              },
              {
                where: "After Services Grid",
                what: "2–3 parent testimonials in card format with first name, city (e.g., 'Sarah M., Anchorage'), and a specific outcome quote.",
                why: "Social proof is most effective after the value proposition is clear. Placing it here answers 'Has this worked for others like me?'",
              },
              {
                where: "Footer + About section",
                what: "'Alaska Local Partner' badge + any professional affiliations (e.g., COPAA membership if applicable).",
                why: "Local trust signals dramatically improve local SEO and reduce skepticism about remote/national services.",
              },
              {
                where: "Contact/Booking form area",
                what: "Privacy note: 'Your information is never shared. All consultations are confidential.' + a small headshot photo.",
                why: "Reduces the vulnerability barrier at the highest-friction point (the moment of committing to contact).",
              },
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 16,
                  marginBottom: i < 3 ? 16 : 0,
                  paddingBottom: i < 3 ? 16 : 0,
                  borderBottom: i < 3 ? `1px solid ${palette.sageLight}` : "none",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    background: palette.goldLight,
                    borderRadius: 8,
                    padding: "6px 10px",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    color: palette.navy,
                    flexShrink: 0,
                    maxWidth: 130,
                    lineHeight: 1.4,
                  }}
                >
                  📍 {t.where}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 700,
                      fontSize: 13,
                      color: palette.navy,
                      marginBottom: 4,
                    }}
                  >
                    {t.what}
                  </div>
                  <div style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12.5, color: palette.textMid, lineHeight: 1.6 }}>
                    → {t.why}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* SECTION 3: SEO */}
        <Section id="seo" title="03 · Local SEO & Visibility Matrix — Alaska Focus" icon="🔍" accent={palette.gold + "50"}>

          <p style={{ fontFamily: "Open Sans, sans-serif", fontSize: 14, color: palette.textMid, lineHeight: 1.7, marginBottom: 28 }}>
            Alaska's special education market is geographically concentrated but underserved online. Ranking for the right terms means being the first result a desperate parent finds at 11pm — before they give up.
          </p>

          {/* Keywords */}
          <div
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: palette.warmGray,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            🎯 5 High-Intent Local Keywords
          </div>

          <Keyword
            kw="Special Education Consultant Anchorage"
            intent="High Intent · Transactional"
            volume="Moderate / Low Competition"
          />
          <Keyword
            kw="IEP Advocate Alaska"
            intent="High Intent · Research"
            volume="Low Competition · Strong Local Signal"
          />
          <Keyword
            kw="IEP Help Fairbanks Alaska"
            intent="High Intent · Hyper-Local"
            volume="Very Low Competition · High Conversion"
          />
          <Keyword
            kw="Special Education Rights Alaska Parents"
            intent="Informational → Commercial"
            volume="Blog-Targeted · Funnel Top"
          />
          <Keyword
            kw="School Advocacy Services Alaska"
            intent="High Intent · Service Specific"
            volume="Low Competition · Direct Match"
          />

          <Note type="info" style={{ marginBottom: 24 }}>
            <strong>Strategy note:</strong> Target "IEP Help [City] Alaska" for Juneau, Wasilla, Kenai, and Sitka as separate landing pages or blog posts — zero competition and high local intent. Use Google Search Console to track after launch.
          </Note>

          {/* Meta */}
          <div
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: palette.warmGray,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              margin: "28px 0 14px",
            }}
          >
            🔎 Homepage Metadata (Google-Optimized)
          </div>

          <MetaBox
            label="Meta Title"
            content="Kage Consultancy | Alaska IEP Advocate & Special Education Consultant"
            chars={67}
            limit={60}
          />
          <Note type="warn">
            This title is 67 characters — slightly over the 60-char soft limit. Consider trimming to: <strong>"Kage Consultancy · IEP Advocate | Alaska Special Education"</strong> (58 chars) to prevent truncation in Google SERPs.
          </Note>

          <div style={{ marginTop: 16 }}>
            <MetaBox
              label="Meta Description"
              content="Kage Consultancy helps Alaska families navigate IEP meetings, special education rights, and school advocacy — guided by a former principal with 20+ years of Alaska school experience. Book a free consultation today."
              chars={213}
              limit={160}
            />
          </div>
          <Note type="warn">
            The full description is 213 chars — trim to stay under 160. Recommended version: <strong>"Alaska IEP advocate helping families navigate special education with confidence. Former principal, 20+ years experience. Book a free consultation."</strong> (148 chars)
          </Note>

          {/* Blog Posts */}
          <div
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: palette.warmGray,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              margin: "28px 0 14px",
            }}
          >
            ✍️ 3 Blog Posts Built to Rank
          </div>

          <BlogCard
            num="01"
            title="What Every Alaska Parent Should Know Before Their Child's First IEP Meeting"
            why="Targets the 'research' phase of the parent journey. High search volume for 'IEP meeting tips' nationally, with Alaska-specific modifier reducing competition dramatically. Positions Kage as the definitive local resource."
            tags={["First-Page Potential", "Top-of-Funnel", "Featured Snippet Candidate"]}
          />
          <BlogCard
            num="02"
            title="Your Child's Rights Under IDEA: A Plain-Language Guide for Alaska Families"
            why="'IDEA rights' + 'Alaska' is a near-zero-competition combination with high buyer intent. Parents searching this are days away from needing an advocate. Establishes EEAT (Experience, Expertise, Authority, Trust) with Google."
            tags={["EEAT Authority", "Commercial Intent", "Evergreen Content"]}
          />
          <BlogCard
            num="03"
            title="How to Read an IEP Evaluation Report: 7 Things Schools Hope You Don't Notice"
            why="The '7 things' format reliably generates shares and backlinks in the parent advocacy space. The 'insider' framing perfectly echoes the founder's 'Principal's Edge' brand positioning and creates urgency to consult."
            tags={["High Shareability", "Backlink Magnet", "Brand Voice Match"]}
          />
        </Section>

        {/* SECTION 4: TECHNICAL UI */}
        <Section id="technical" title="04 · Technical UI Guidelines — Framer & Squarespace Implementation" icon="📱" accent={palette.navy + "25"}>

          {/* Mobile UX */}
          <div
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: palette.warmGray,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            📱 Mobile UX Specification
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
            {/* Phone mockup */}
            <div
              style={{
                flex: "0 0 180px",
                background: palette.navy,
                borderRadius: 24,
                padding: "24px 12px",
                border: `3px solid ${palette.navyLight}`,
                boxShadow: "0 8px 32px rgba(27,46,75,0.25)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ background: "#fff", borderRadius: 6, padding: "10px 12px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 11, fontWeight: 800, color: palette.navy, marginBottom: 4 }}>
                  Need IEP Help?
                </div>
                <div style={{ background: palette.warmGrayLight, borderRadius: 4, padding: "8px 10px", marginBottom: 6 }}>
                  <div style={{ fontSize: 8, color: palette.textMid, fontFamily: "Open Sans, sans-serif", marginBottom: 2 }}>Your Name</div>
                  <div style={{ height: 1, background: palette.sageLight }} />
                </div>
                <div style={{ background: palette.warmGrayLight, borderRadius: 4, padding: "8px 10px", marginBottom: 6 }}>
                  <div style={{ fontSize: 8, color: palette.textMid, fontFamily: "Open Sans, sans-serif", marginBottom: 2 }}>Email Address</div>
                  <div style={{ height: 1, background: palette.sageLight }} />
                </div>
                <div style={{ background: palette.warmGrayLight, borderRadius: 4, padding: "8px 10px", marginBottom: 8, height: 36 }}>
                  <div style={{ fontSize: 8, color: palette.textMid, fontFamily: "Open Sans, sans-serif" }}>How can I help? (optional)</div>
                </div>
                <div
                  style={{
                    background: palette.sage,
                    color: "#fff",
                    borderRadius: 5,
                    padding: "8px",
                    textAlign: "center",
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 700,
                    fontSize: 8,
                    letterSpacing: "0.05em",
                  }}
                >
                  BOOK A CONSULTATION
                </div>
                <div style={{ textAlign: "center", fontSize: 7, color: palette.textMid, fontFamily: "Open Sans, sans-serif", marginTop: 5 }}>
                  🔒 100% Confidential
                </div>
              </div>
            </div>

            {/* Mobile specs */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {[
                { spec: "Form Fields", detail: "Full-width (100%), min 48px tap target height. No side-by-side fields on mobile. One field per row." },
                { spec: "CTA Button", detail: "Sticky bottom bar on scroll on mobile. Full-width button (calc(100% - 32px)). Rounded corners (border-radius: 10px)." },
                { spec: "Font Sizes", detail: "Body: 16px minimum (prevents iOS zoom on focus). Headers: 24–32px. Labels: 14px." },
                { spec: "Spacing", detail: "Horizontal padding: 20–24px. Section vertical spacing: 56px min. Cards: 16px gap." },
                { spec: "Galaxy Tab / iPad", detail: "2-column services grid at ≥768px. Single-column below. Navigation: hamburger below 768px." },
                { spec: "Contact Form", detail: "Floating label pattern (Squarespace-native or Framer custom component). Success state: full-page confirmation, not inline." },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 12,
                    marginBottom: 10,
                    padding: "10px 14px",
                    background: palette.cream,
                    borderRadius: 8,
                    border: `1px solid ${palette.sageLight}`,
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: 11,
                      fontWeight: 700,
                      color: palette.navy,
                      flexShrink: 0,
                      width: 100,
                    }}
                  >
                    {s.spec}
                  </div>
                  <div style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12.5, color: palette.textMid, lineHeight: 1.5 }}>
                    {s.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Logic */}
          <div
            style={{
              background: `linear-gradient(135deg, ${palette.navy}08, ${palette.sage}12)`,
              border: `1.5px solid ${palette.sage}60`,
              borderRadius: 14,
              padding: "28px",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: palette.warmGray,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              ⚡ CTA Logic: Why "Book a Consultation" Outperforms "Contact Us"
            </div>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 20 }}>
              <div
                style={{
                  flex: 1,
                  minWidth: 160,
                  background: "#FFE9E9",
                  borderRadius: 10,
                  padding: "16px",
                  border: "1.5px solid #FFBBBB",
                }}
              >
                <div style={{ fontSize: 18, marginBottom: 6 }}>❌</div>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#C04040", marginBottom: 6 }}>
                  "Contact Us"
                </div>
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {[
                    "Vague — implies cold outreach",
                    "Creates uncertainty about next steps",
                    "Zero implied value exchange",
                    "Feels like filling out a form",
                    "Low emotional commitment trigger",
                  ].map((x, i) => (
                    <li key={i} style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12, color: "#774040", marginBottom: 3, lineHeight: 1.4 }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  flex: 1,
                  minWidth: 160,
                  background: "#E9F4EE",
                  borderRadius: 10,
                  padding: "16px",
                  border: "1.5px solid #7A9E87",
                }}
              >
                <div style={{ fontSize: 18, marginBottom: 6 }}>✅</div>
                <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: palette.navy, marginBottom: 6 }}>
                  "Book a Consultation"
                </div>
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {[
                    "Implies a defined, professional interaction",
                    "Sets expectation: you will get 1:1 expert time",
                    "Mirrors medical/legal phrasing parents trust",
                    "Activates forward momentum mentally",
                    "Higher conversion in service-based niches",
                  ].map((x, i) => (
                    <li key={i} style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12, color: "#2A5A3A", marginBottom: 3, lineHeight: 1.4 }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Note type="tip">
              Pair "Book a Consultation" with a <strong>low-commitment qualifier</strong> nearby: <em>"Free 20-minute discovery call — no obligation."</em> This removes the #1 barrier for anxious parents who fear wasting time or being sold to. The phrase "discovery call" is less clinical than "consultation" alone.
            </Note>
          </div>

          {/* Accessibility Checklist */}
          <div
            style={{
              background: palette.cream,
              borderRadius: 12,
              padding: "24px",
              border: `1px solid ${palette.sageLight}`,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: palette.warmGray,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              ♿ WCAG 2.1 AA Accessibility Checklist
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
              {[
                "4.5:1 min contrast for all body text",
                "All images have descriptive alt text",
                "Focus states visible on all interactive elements",
                "Form labels always visible (not placeholder-only)",
                "Skip-to-content link at page top",
                "No color-only information conveyance",
                "Video/audio content has captions (if used)",
                "Headings follow logical H1→H2→H3 hierarchy",
                "Tap targets minimum 44×44px on mobile",
                "PDF downloads are tagged/accessible",
                "ARIA labels on icon-only buttons",
                "Error messages are text-based, not color-only",
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                    padding: "8px 10px",
                    background: "#fff",
                    borderRadius: 7,
                    border: `1px solid ${palette.sageLight}`,
                  }}
                >
                  <span style={{ color: palette.sage, fontSize: 14, flexShrink: 0, marginTop: 1 }}>✓</span>
                  <span style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12, color: palette.text, lineHeight: 1.5 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Footer */}
        <div
          style={{
            background: `linear-gradient(135deg, ${palette.navy}, ${palette.navyLight})`,
            borderRadius: 14,
            padding: "28px 32px",
            display: "flex",
            gap: 20,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: 200 }}>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 18,
                fontWeight: 800,
                color: "#fff",
                marginBottom: 4,
              }}
            >
              Kage Consultancy
            </div>
            <div
              style={{
                fontFamily: "Open Sans, sans-serif",
                fontSize: 12,
                color: "rgba(255,255,255,0.5)",
              }}
            >
              Website Blueprint · UX/UI + SEO Strategy
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Brand ✓", "Architecture ✓", "Local SEO ✓", "Technical UI ✓"].map((l) => (
              <span
                key={l}
                style={{
                  background: `${palette.sage}30`,
                  color: palette.sageMid,
                  borderRadius: 20,
                  padding: "5px 12px",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
