import React, { useEffect, useState } from "react";
import { getSheetData } from "../../services/sheetService";

const MEMBERS = [
  { key: "EARL",  name: "Earl Ruzzle Cruz",  initials: "EC", color: "#1D9E75", bg: "#E1F5EE", text: "#085041" },
  { key: "LYKA",  name: "Lyka Anne Canillo",  initials: "LC", color: "#D4537E", bg: "#FBEAF0", text: "#72243E" },
  { key: "TROY",  name: "Troy Ca-ang",  initials: "TC", color: "#185FA5", bg: "#E6F1FB", text: "#0C447C" },
  { key: "VINCE", name: "Vince Leinnard Pascua", initials: "VP", color: "#BA7517", bg: "#FAEEDA", text: "#633806" },
];

const PHASES = ["Paper and Title", "Proposal", "Final"];

const fmt = (n) => "₱" + Math.round(n).toLocaleString();

const computeTotals = (data) => {
  const t = {};
  MEMBERS.forEach((m) => {
    t[m.key] = data.reduce((s, r) => s + Number(r[m.key] || 0), 0);
  });
  return t;
};

// ─── Font stacks ────────────────────────────────────────────────────
// Serif for display/headings → formal, editorial feel
// Body sans-serif → clean, readable at all sizes
// Monospace only for numbers → precision without losing formality

const FONT_SERIF = "'Georgia', 'Times New Roman', serif";
const FONT_BODY  = "'Inter', 'Segoe UI', system-ui, sans-serif";
const FONT_MONO  = "'Courier New', monospace";

// ─── Styles ─────────────────────────────────────────────────────────

const styles = {
  wrap: {
    fontFamily: FONT_BODY,
    color: "#1A1A18",
    maxWidth: 720,
    margin: "0 auto",
    paddingBottom: "2.5rem",
    background: "#fff",
  },

  // Header
  header: { padding: "2rem 1.75rem 0", marginBottom: "1.75rem" },
  eyebrow: {
    fontFamily: FONT_BODY,
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#888780",
    marginBottom: 8,
  },
  title: {
    fontFamily: FONT_SERIF,
    fontSize: 30,
    fontWeight: 400,
    lineHeight: 1.2,
    color: "#1A1A18",
    letterSpacing: "-0.01em",
  },
  titleStrong: {
    fontFamily: FONT_SERIF,
    fontWeight: 700,
    color: "#1D9E75",
    fontSize: 32,
  },

  // Summary strip
  summaryStrip: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 10,
    padding: "0 1.75rem",
    marginBottom: "1rem",
  },

  // Balance bar
  balanceBarWrap: { padding: "0 1.75rem", marginBottom: "1.75rem" },
  balanceBarTrack: {
    height: 4,
    background: "#EBEBEA",
    borderRadius: 99,
    overflow: "hidden",
    border: "0.5px solid rgba(0,0,0,0.07)",
  },
  balanceBarLabels: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 6,
  },
  balanceBarLabel: {
    fontFamily: FONT_BODY,
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#AAAA9A",
  },

  // Tab bar
  tabBarOuter: {
    display: "flex",
    gap: 4,
    margin: "0 1.75rem 1.5rem",
    background: "#F4F4F2",
    borderRadius: 8,
    padding: 3,
    border: "0.5px solid rgba(0,0,0,0.08)",
  },

  // Section label
  sectionLabel: {
    fontFamily: FONT_BODY,
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: "#AAAA9A",
    padding: "0 1.75rem",
    marginBottom: 12,
  },

  // Member grid
  memberGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 10,
    padding: "0 1.75rem",
    marginBottom: "1.75rem",
  },

  // Share bars
  shareBars: { padding: "0 1.75rem", marginBottom: "1.5rem" },
  barRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 10 },
  barName: {
    fontFamily: FONT_BODY,
    fontSize: 12,
    fontWeight: 500,
    color: "#888780",
    width: 44,
    flexShrink: 0,
  },
  barTrack: {
    flex: 1,
    height: 4,
    background: "#EBEBEA",
    borderRadius: 99,
    overflow: "hidden",
    border: "0.5px solid rgba(0,0,0,0.07)",
  },
  barPct: {
    fontFamily: FONT_MONO,
    fontSize: 11,
    fontWeight: 600,
    color: "#1A1A18",
    width: 34,
    textAlign: "right",
  },

  // Expenses
  expensesList: { padding: "0 1.75rem" },
  expenseRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "0.5px solid rgba(0,0,0,0.08)",
  },
  expenseDesc: {
    fontFamily: FONT_BODY,
    fontSize: 13,
    fontWeight: 400,
    color: "#1A1A18",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  expenseDot: {
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: "#D4537E",
    flexShrink: 0,
  },
  expenseAmt: {
    fontFamily: FONT_MONO,
    fontSize: 13,
    fontWeight: 600,
    color: "#72243E",
  },
  expenseEmpty: {
    fontFamily: FONT_BODY,
    fontSize: 13,
    fontStyle: "italic",
    color: "#AAAA9A",
    textAlign: "center",
    padding: "2.5rem 0",
  },
};

// ─── Sub-components ─────────────────────────────────────────────────

const PHASE_GOALS = {
  "PAPER AND TITLE": 907,
  PROPOSAL: 1100,
  FINAL: 1100,
};

const TOTAL_GOAL =
  PHASE_GOALS["PAPER AND TITLE"] +
  PHASE_GOALS.PROPOSAL +
  PHASE_GOALS.FINAL;

const getPhasePercent = (val, phase) => {
  const goal = PHASE_GOALS[phase] || 1100;
  return goal > 0 ? Math.min((val / goal) * 100, 100) : 0;
};

const StatCard = ({ label, value, sign, accentColor }) => (
  <div
    style={{
      background: "#F4F4F2",
      borderRadius: 10,
      padding: "16px 18px",
      position: "relative",
      overflow: "hidden",
      border: "0.5px solid rgba(0,0,0,0.06)",
      height: 80,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 3,
        background: accentColor,
        opacity: 0.65,
      }}
    />
    <p
      style={{
        fontFamily: FONT_BODY,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: "#AAAA9A",
        marginBottom: 8,
      }}
    >
      {label}
    </p>
    <p
      style={{
        fontFamily: FONT_MONO,
        fontSize: 17,
        fontWeight: 600,
        color: accentColor,
        lineHeight: 1,
      }}
    >
      {value}
    </p>
    <span
      style={{
        position: "absolute",
        top: 12, right: 14,
        fontFamily: FONT_MONO,
        fontSize: 12,
        fontWeight: 700,
        color: accentColor,
        opacity: 0.25,
      }}
    >
      {sign}
    </span>
  </div>
);

const Avatar = ({ member }) => (
  <div
    style={{
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: member.bg,
      color: member.text,
      fontFamily: FONT_BODY,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.04em",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    {member.initials}
  </div>
);

const MemberCard = ({ member, phaseTotals }) => {
  const total = PHASES.reduce(
    (s, p) => s + (phaseTotals[p.toUpperCase()]?.[member.key] || 0),
    0
  );

  return (
    <div
      style={{
        background: "#fff",
        border: "0.5px solid rgba(0,0,0,0.09)",
        borderRadius: 12,
        padding: "16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, bottom: 0,
          width: 3,
          background: member.color,
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <Avatar member={member} />
        <div>
          <p style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#1A1A18" }}>
            {member.name}
          </p>
          <p style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#888780", display: "flex", alignItems: "flex-start",}}>
            {fmt(total)} total
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }}>
        {PHASES.map((phase) => (
          <div
            key={phase}
            style={{ background: "#F9F9F7", borderRadius: 6, padding: "8px 8px 7px" }}
          >
            <p
              style={{
                fontFamily: FONT_BODY,
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#AAAA9A",
                marginBottom: 4,
              }}
            >
              {phase}
            </p>
            <p style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 600, color: "#1A1A18" }}>
              {fmt(phaseTotals[phase.toUpperCase()]?.[member.key] || 0)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const TabBtn = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      flex: 1,
      padding: "8px 10px",
      borderRadius: 6,
      fontSize: 11,
      fontFamily: FONT_BODY,
      fontWeight: active ? 600 : 400,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      cursor: "pointer",
      border: active ? "0.5px solid rgba(0,0,0,0.12)" : "none",
      background: active ? "#fff" : "transparent",
      color: active ? "#1A1A18" : "#888780",
      transition: "all 0.15s",
    }}
  >
    {label}
  </button>
);

// ─── Main Dashboard ─────────────────────────────────────────────────

export default function Dashboard() {
  const [paper, setPaper] = useState([]);
  const [proposal, setProposal] = useState([]);
  const [finalDefense, setFinalDefense] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [activeTab, setActiveTab] = useState("members");
  const [animated, setAnimated] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (selectedMember) setShowModal(true);
    else setShowModal(false);
  }, [selectedMember]);

  useEffect(() => {
    getSheetData("Ream&TitleDef").then(setPaper);
    getSheetData("Proposal").then(setProposal);
    getSheetData("FinalDefense").then(setFinalDefense);
    getSheetData("Expenses").then(setExpenses);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(t);
  }, []);

  const paperTotals    = computeTotals(paper);
  const proposalTotals = computeTotals(proposal);
  const finalTotals    = computeTotals(finalDefense);

  const phaseTotals = {
    "PAPER AND TITLE": paperTotals,
    PROPOSAL:          proposalTotals,
    FINAL:             finalTotals,
  };

  const getMemberLogs = (memberKey) => {
    const all = [...paper, ...proposal, ...finalDefense];
    return all
      .filter((r) => r[memberKey])
      .map((r) => ({
        date: r.DATE || r.Date || "",
        amount: Number(r[memberKey] || 0),
        phase: r.PHASE || "",
      }));
  };

  
  const grandTotal = MEMBERS.reduce(
    (s, m) =>
      s +
      (paperTotals[m.key] || 0) +
      (proposalTotals[m.key] || 0) +
      (finalTotals[m.key] || 0),
    0
  );
  const totalExpenses = expenses.reduce((s, r) => s + Number(r.AMOUNT || 0), 0);
  const balance       = grandTotal - totalExpenses;
  const spentPct      =
    grandTotal > 0
      ? Math.min(Math.round((totalExpenses / grandTotal) * 100), 100)
      : 0;

  const getMemberTotal = (m) =>
    (paperTotals[m.key] || 0) +
    (proposalTotals[m.key] || 0) +
    (finalTotals[m.key] || 0);

  return (
    <div style={styles.wrap}>
      {/* ── Header ── */}
      <div style={styles.header}>
        <h1 style={styles.title}>
          <strong style={styles.titleStrong}>Thesis Finance Tracker</strong>
        </h1>
      </div>

      {/* ── Summary Cards ── */}
      <div style={styles.summaryStrip}>
        <StatCard label="Total Amount" value={fmt(grandTotal)}    sign="+" accentColor="#1D9E75" />
        <StatCard label="Expenses"     value={fmt(totalExpenses)} sign="−" accentColor="#D4537E" />
        <StatCard
          label="Balance"
          value={fmt(balance)}
          sign="="
          accentColor={balance >= 0 ? "#1D9E75" : "#D4537E"}
        />
      </div>

      {/* ── Balance progress bar ── */}
      <div style={styles.balanceBarWrap}>
        <div style={styles.balanceBarTrack}>
          <div
            style={{
              height: "100%",
              width: animated ? spentPct + "%" : "0%",
              background: balance >= 0 ? "#1D9E75" : "#D4537E",
              borderRadius: 99,
              transition: "width 0.8s cubic-bezier(0.25, 1, 0.5, 1)",
            }}
          />
        </div>
        <div style={styles.balanceBarLabels}>
          <span style={styles.balanceBarLabel}>Spent</span>
          <span style={styles.balanceBarLabel}>Remaining</span>
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div style={styles.tabBarOuter}>
        {["members", "expenses"].map((t) => (
          <TabBtn
            key={t}
            label={t.charAt(0).toUpperCase() + t.slice(1)}
            active={activeTab === t}
            onClick={() => setActiveTab(t)}
          />
        ))}
      </div>

      {/* ── Members Panel ── */}
      {activeTab === "members" && (
        <>
          <p style={styles.sectionLabel}>Contribution Breakdown</p>

          <div style={styles.memberGrid}>
            {MEMBERS.map((m) => (
              <div
                key={m.key}
                onClick={() => setSelectedMember(m)}
                style={{
                  background: "#fff",
                  border: "0.5px solid rgba(0,0,0,0.09)",
                  borderRadius: 12,
                  padding: 16,
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: 600 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: "#888" }}>
                  View your full progress →
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── Expenses Panel ── */}
{activeTab === "expenses" && (
  <>
    <p style={{ ...styles.sectionLabel, marginBottom: 10 }}>
      Expense Log
    </p>

    <div
      style={{
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 12,
        padding: 10,
        maxHeight: "60vh",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {expenses.length === 0 ? (
        <p style={{ fontSize: 12, color: "#999" }}>
          No expenses recorded yet.
        </p>
      ) : (
        [...expenses]
          .sort((a, b) => {
            const dateA = new Date(a.DATE || a.Date || a.date || 0);
            const dateB = new Date(b.DATE || b.Date || b.date || 0);
            return dateB - dateA;
          })
          .map((e, i) => {
            const date = e.DATE || e.Date || e.date || "";

            const description =
              e.DESCRIPTION ||
              e.Description ||
              e.ITEM ||
              e.Item ||
              e.NAME ||
              "Expense";

            const amount = Number(e.AMOUNT || e.Amount || 0);

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  padding: "10px 6px",
                  borderBottom:
                    i === expenses.length - 1
                      ? "none"
                      : "1px solid #f2f2f2",
                  transition: "background 0.2s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#fafafa")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {/* LEFT SIDE */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    maxWidth: "70%",
                  }}
                >
                  {/* top row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#D4537E",
                        flexShrink: 0,
                      }}
                    />

                    <span
                      style={{
                        fontSize: 11,
                        color: "#999",
                      }}
                    >
                      {date}
                    </span>
                  </div>

                  {/* description */}
                  <span
                    style={{
                      fontSize: 13,
                      color: "#222",
                      lineHeight: 1.3,
                      wordBreak: "break-word",
                    }}
                  >
                    {description}
                  </span>
                </div>

                {/* RIGHT SIDE */}
                <div
                  style={{
                    textAlign: "right",
                    fontFamily: "monospace",
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#D4537E",
                    whiteSpace: "nowrap",
                  }}
                >
                  −{fmt(amount)}
                </div>
              </div>
            );
          })
      )}
    </div>
  </>
)}

      {/* MODAL */}
      {selectedMember && (
        <div
          onClick={() => setSelectedMember(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,

            // FADE BACKDROP
            opacity: showModal ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: 16,
              width: 460,
              maxHeight: "85vh",
              overflowY: "auto",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              padding: 24,

              // ANIMATION
              transform: showModal
                ? "translateY(0px) scale(1)"
                : "translateY(20px) scale(0.95)",
              opacity: showModal ? 1 : 0,
              transition:
                "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
            }}
          >

            {/* OVERALL PROGRESS CARD */}
            <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              background: "#f9f9f9",
              padding: 16,
              borderRadius: 12,
              marginBottom: 16,

              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.01)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
              {/* DONUT */}
              <div style={{ position: "relative", width: 110, height: 110 }}>
                <svg width="110" height="110">
                  <circle
                    cx="55"
                    cy="55"
                    r="40"
                    stroke="#e6e6e6"
                    strokeWidth="10"
                    fill="none"
                  />

                  <circle
                    cx="55"
                    cy="55"
                    r="40"
                    stroke={selectedMember.color}
                    strokeWidth="10"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={
                      2 * Math.PI * 40 *
                      (1 - getMemberTotal(selectedMember) / TOTAL_GOAL)
                    }
                    transform="rotate(-90 55 55)"
                    style={{ transition: "stroke-dashoffset 0.5s ease" }}
                  />
                </svg>

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "monospace",
                  }}
                >
                  <div style={{ fontSize: 16, fontWeight: 700 }}>
                    {Math.round(
                      (getMemberTotal(selectedMember) / TOTAL_GOAL) * 100
                    )}
                    %
                  </div>
                  <div style={{ fontSize: 10, color: "#888" }}>Progress</div>
                </div>
              </div>

              {/* STATS */}
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
                  Total Contribution
                </p>
                <p style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>
                  {fmt(getMemberTotal(selectedMember))}{" "}
                  <span style={{ fontSize: 12, color: "#888" }}>
                    / {TOTAL_GOAL}
                  </span>
                </p>
              </div>
            </div>

            {/* PHASE PROGRESS */}
            <div style={{ marginBottom: 18 }}>
              <h4 style={{ marginBottom: 10 }}>Phase Progress</h4>

              {PHASES.map((p) => {
                const val =
                  phaseTotals[p.toUpperCase()]?.[selectedMember.key] || 0;
                const pct = getPhasePercent(val, p);

                return (
                  <div
                    key={p}
                    style={{
                      marginBottom: 12,
                      padding: 10,
                      borderRadius: 10,
                      background: "#fafafa",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        marginBottom: 6,
                      }}
                    >
                      <span>{p}</span>
                      <span style={{ color: "#777" }}>{fmt(val)}</span>
                    </div>

                    <div
                      style={{
                        background: "#eaeaea",
                        height: 7,
                        borderRadius: 8,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: pct + "%",
                          height: "100%",
                          background: selectedMember.color,
                          transition: "width 0.4s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* LOGS */}
            <div>
              <h4 style={{ marginBottom: 10, fontSize: 14 }}>
                Contribution Logs
              </h4>

              <div
                style={{
                  maxHeight: 200,
                  overflowY: "auto",
                  border: "1px solid #eee",
                  borderRadius: 12,
                  background: "#fff",
                  padding: 6,
                }}
              >
                {getMemberLogs(selectedMember.key).length === 0 ? (
                  <p
                    style={{
                      fontSize: 12,
                      color: "#999",
                      textAlign: "center",
                      padding: "10px 0",
                    }}
                  >
                    No logs found
                  </p>
                ) : (
                  [...getMemberLogs(selectedMember.key)]
                    .sort(
                      (a, b) =>
                        new Date(b.date || 0) - new Date(a.date || 0)
                    )
                    .map((l, i, arr) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "10px 8px",
                          borderRadius: 8,
                          marginBottom: 6,
                          background: "#fafafa",
                          transition: "all 0.2s ease",
                          cursor: "default",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#f3f3f3")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "#fafafa")
                        }
                      >
                        {/* LEFT SIDE */}
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 11,
                              color: "#888",
                            }}
                          >
                            {l.date}
                          </span>

                          
                        </div>

                        {/* RIGHT SIDE */}
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: 13,
                            fontWeight: 700,
                            color: "#1D9E75",
                          }}
                        >
                          +{l.amount}
                        </span>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}