"use client";
import { useState } from "react";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT  = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK  = "#16202e";
const TEAL  = "#00d4c8";
const TEAL_DARK = "#1a4a50";

/* ── Phone mockup (SVG) ──────────────────────────────────── */
function PhoneMockup() {
  return (
    <div style={{ position: "relative", width: 240, flexShrink: 0 }}>
      {/* trusted badge */}
      <div style={{
        position: "absolute", top: 20, right: -20, zIndex: 10,
        width: 90, height: 90, borderRadius: "50%",
        background: "#1a6060",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)"
      }}>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", textAlign: "center", lineHeight: 1.3 }}>受到信任</span>
        <span style={{ fontSize: 20, fontWeight: 800, color: "white", lineHeight: 1 }}>500万</span>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>用户</span>
      </div>

      {/* phone shell */}
      <div style={{
        borderRadius: 32, background: "#1a1a2e",
        border: "2px solid rgba(255,255,255,0.15)",
        padding: "12px 10px", boxShadow: "0 24px 60px rgba(0,0,0,0.55)"
      }}>
        {/* notch */}
        <div style={{ width: 80, height: 20, background: "#0a0a15", borderRadius: 10,
          margin: "0 auto 10px", border: "1px solid rgba(255,255,255,0.1)" }} />
        {/* screen content */}
        <div style={{ borderRadius: 20, background: "#0f1724", overflow: "hidden", padding: "16px 14px" }}>
          {/* score ring */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <svg width="120" height="120" viewBox="0 0 120 120" style={{ display: "block", margin: "0 auto" }}>
              <defs>
                <linearGradient id="pr" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00b8aa" />
                  <stop offset="100%" stopColor="#4ae8e0" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8"/>
              <circle cx="60" cy="60" r="50" fill="none" stroke="url(#pr)" strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="251 314"
                strokeDashoffset="78"
                transform="rotate(-90 60 60)" />
              <text x="60" y="54" textAnchor="middle" style={{ fontSize: 9, fill: "rgba(255,255,255,0.4)", fontFamily: FONT }}>信用评分</text>
              <text x="60" y="70" textAnchor="middle" style={{ fontSize: 26, fontWeight: 800, fill: "white", fontFamily: FONT }}>757</text>
              <text x="60" y="83" textAnchor="middle" style={{ fontSize: 9, fill: TEAL, fontWeight: 700, fontFamily: FONT }}>↑ 20分</text>
            </svg>
          </div>
          {/* mini factor bars */}
          {[["还款记录","92%"],["信用利用率","71%"],["账户历史","85%"]].map(([label, pct]) => (
            <div key={label} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{label}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: TEAL }}>{pct}</span>
              </div>
              <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,0.1)" }}>
                <div style={{ height: "100%", borderRadius: 2, background: TEAL, width: pct }} />
              </div>
            </div>
          ))}
          {/* alert card */}
          <div style={{ marginTop: 12, padding: "8px 10px", borderRadius: 8,
            background: "rgba(0,212,200,0.1)", border: "1px solid rgba(0,212,200,0.2)" }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: TEAL, marginBottom: 2 }}>📊 报告洞察</div>
            <div style={{ fontSize: 8, color: "rgba(255,255,255,0.55)", lineHeight: 1.4 }}>
              你的信用卡使用率超过了 70%
            </div>
          </div>
        </div>
        {/* home bar */}
        <div style={{ width: 60, height: 4, background: "rgba(255,255,255,0.2)",
          borderRadius: 2, margin: "10px auto 0" }} />
      </div>
    </div>
  );
}

/* ── Accounts phone mockup ───────────────────────────────── */
function AccountsPhone() {
  const accounts = [
    { name: "信用卡", balance: "¥7,100", pct: 71, color: "#ef4444" },
    { name: "消费贷款", balance: "¥3,200", pct: 64, color: "#f59e0b" },
    { name: "住房抵押", balance: "¥248,936", pct: 94, color: "#ef4444" },
    { name: "活期账户", balance: "¥0", pct: 0, color: "#22c55e" },
  ];
  return (
    <div style={{ borderRadius: 28, background: "#1a1a2e",
      border: "2px solid rgba(255,255,255,0.15)",
      padding: "10px 10px 16px", width: 220, flexShrink: 0,
      boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
      <div style={{ width: 70, height: 18, background: "#0a0a15", borderRadius: 9, margin: "0 auto 8px",
        border: "1px solid rgba(255,255,255,0.1)" }} />
      <div style={{ borderRadius: 16, background: "#0f1724", padding: "12px 10px" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "white", marginBottom: 10 }}>我的账户</div>
        {accounts.map(a => (
          <div key={a.name} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>{a.name}</span>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{a.balance}</span>
            </div>
            <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,0.1)" }}>
              <div style={{ height: "100%", borderRadius: 2, background: a.color, width: `${a.pct}%` }} />
            </div>
            <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>使用率 {a.pct}%</div>
          </div>
        ))}
        <div style={{ marginTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 8 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: 6 }}>还款历史</div>
          <div style={{ display: "flex", gap: 4 }}>
            {["✓","✓","✓","✓","✓","!","✓"].map((s, i) => (
              <div key={i} style={{ width: 18, height: 18, borderRadius: "50%",
                background: s === "✓" ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: `1px solid ${s === "✓" ? "#22c55e" : "#ef4444"}44` }}>
                <span style={{ fontSize: 8, color: s === "✓" ? "#22c55e" : "#ef4444" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── FAQ accordion ───────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items = [
    { q: "为什么要查看我的信用评分？", a: "定期查看信用评分能帮助你了解自己在贷款机构眼中的形象，提前发现潜在问题，并在申请贷款前做好充分准备。评分越高，获批贷款的概率越大，利率也往往更优惠。" },
    { q: "信用评分对我有什么帮助？", a: "信用评分直接影响你能否申请到贷款、信用卡，以及获得的利率水平。了解评分构成，能让你有针对性地提升资质，在申请时获得更好的条件。" },
    { q: "注册会影响我的征信记录吗？", a: "完全不会。智贷通使用软查询技术查询你的征信信息，这种查询方式不会出现在贷款机构看到的征信报告中，因此不会对你的评分产生任何影响。" },
    { q: "什么是信用评分？", a: "信用评分是金融机构根据你的还款历史、负债情况、账户年龄等多个维度，对你信用状况的综合量化评估。中国个人信用评分通常在 300 至 900 分之间，分数越高代表信用状况越好。" },
    { q: "查看贷款产品会影响我的评分吗？", a: "不会。在智贷通浏览和比较贷款产品只涉及软查询，完全不影响你的征信记录。只有当你正式提交贷款申请时，贷款机构才会进行影响征信的硬查询。" },
    { q: "智贷通是如何运作的？", a: "智贷通通过安全、加密的方式获取你的征信数据，结合 AI 模型分析你在各家银行的通过概率，并为你匹配最合适的贷款产品。全程免费，数据加密存储，绝不售卖给第三方。" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "20px 0", background: "none", border: "none", cursor: "pointer",
              fontFamily: FONT, textAlign: "left"
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.85)" }}>{item.q}</span>
            <span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", flexShrink: 0, marginLeft: 16,
              transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
          </button>
          {open === i && (
            <div style={{ paddingBottom: 20, fontSize: 14, color: "rgba(255,255,255,0.55)",
              lineHeight: 1.8, fontWeight: 400, maxWidth: 680 }}>
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Main Page ───────────────────────────────────────────── */
export default function CreditScorePage() {
  const [email, setEmail] = useState("");

  const featureCards = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="20" height="20" rx="3" stroke={TEAL} strokeWidth="1.8" fill="none"/>
          <path d="M8 18 L11 14 L14 16 L17 11 L20 13" stroke={TEAL} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "提升你的信用健康度",
      desc: "从了解贷款机构如何看待你，到获取改善建议，智贷通让信用管理变得清晰简单。",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="5" y="4" width="14" height="20" rx="2.5" stroke={TEAL} strokeWidth="1.8" fill="none"/>
          <circle cx="21" cy="20" r="5" stroke={TEAL} strokeWidth="1.8" fill="none"/>
          <path d="M19 20 L20.5 21.5 L23 18.5" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: "追踪评分变化趋势",
      desc: "支持查看 3 个月、6 个月、1 年的评分走势，帮你看清信用健康的长期规律。",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="5" y="6" width="18" height="16" rx="2.5" stroke={TEAL} strokeWidth="1.8" fill="none"/>
          <circle cx="14" cy="10" r="2.5" stroke={TEAL} strokeWidth="1.5" fill="none"/>
          <path d="M9 19 C9 16 19 16 19 19" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: "用「护盾」保护你的信息",
      desc: "实时监控你的征信报告，一旦出现异常变动立即提醒，让你的个人信息和财务安全有保障。",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 4 C14 4 6 7 6 14 L6 19 C6 21 8 23 14 24 C20 23 22 21 22 19 L22 14 C22 7 14 4 14 4Z" stroke={TEAL} strokeWidth="1.8" fill="none"/>
          <path d="M10 14 L13 17 L18 11" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "遇见你的 AI 信用顾问",
      desc: "智贷通 AI 解读你征信报告中发生的变化，带你深入了解每项关键记录，始终伴你左右。",
    },
  ];

  const threeFeatures = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="24" height="32" rx="3" stroke={TEAL} strokeWidth="2" fill="none"/>
          <path d="M14 28 L18 22 L22 25 L27 18 L32 21" stroke={TEAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="37" cy="37" r="9" fill="#0f1724" stroke={TEAL} strokeWidth="2"/>
          <path d="M33 37 L36 40 L41 34" stroke={TEAL} strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ),
      title: "了解贷款机构如何看你",
      desc: "关联账户后获得更精准的个性化贷款匹配，并清楚了解你在各家银行的申请通过概率。",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <path d="M8 36 L16 24 L22 29 L30 16 L40 22" stroke={TEAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M36 22 L42 22 L42 28" stroke={TEAL} strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "提升你的信用评分",
      desc: "通过我们的专家视频和文章，用通俗的语言读懂信用知识，做出更聪明的财务决策。",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="14" width="36" height="24" rx="3" stroke={TEAL} strokeWidth="2" fill="none"/>
          <rect x="14" y="6" width="20" height="12" rx="2" stroke={TEAL} strokeWidth="2" fill="none"/>
          <line x1="14" y1="24" x2="34" y2="24" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="14" y1="30" x2="28" y2="30" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: "发现专属贷款产品",
      desc: "信用卡、消费贷款、经营贷款等，全部按你的资质匹配筛选，找到最适合你的那一款。",
    },
  ];

  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{ position: "relative", minHeight: 600, display: "flex", alignItems: "center" }}>
        {/* background photo */}
        <img src="/hero.avif" alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        {/* gradient overlay */}
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(16,24,40,0.92) 0%, rgba(16,24,40,0.75) 55%, rgba(16,24,40,0.3) 100%)" }} />
        {/* bottom fade into next section colour */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
          background: "linear-gradient(to bottom, transparent, #1a2840)" }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full py-20"
          style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "center" }}>
          <div>
            <h1 style={{
              fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 700, color: "white",
              lineHeight: 1.15, marginBottom: 18, letterSpacing: "-0.02em"
            }}>
              你的贷款评分<br />与报告，永久免费
            </h1>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", fontWeight: 400,
              lineHeight: 1.7, marginBottom: 32 }}>
              加入 500 万信任我们的用户。
            </p>
            {/* email + CTA */}
            <div style={{ display: "flex", gap: 0, maxWidth: 460 }}>
              <input
                type="email" placeholder="输入你的邮箱"
                value={email} onChange={e => setEmail(e.target.value)}
                style={{
                  flex: 1, padding: "14px 18px", fontSize: 14, fontFamily: FONT,
                  background: "rgba(255,255,255,0.95)", color: "#1a1a2e",
                  border: "none", borderRadius: "8px 0 0 8px", outline: "none"
                }}
              />
              <Link href="/evaluate" style={{
                padding: "14px 22px", fontSize: 14, fontWeight: 700,
                background: TEAL_DARK, color: "white",
                borderRadius: "0 8px 8px 0", textDecoration: "none", whiteSpace: "nowrap"
              }}>
                获取我的评分
              </Link>
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 12 }}>
              智贷通是贷款中介，不是直接贷款机构
            </p>
          </div>
          <div className="hidden lg:block">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ── "中国领先的贷款评分平台" ──────────────────────── */}
      {/* 色调：中蓝灰（明显亮于 hero 底色，形成节奏感） */}
      <section style={{ padding: "72px 24px", backgroundColor: "#1a2840" }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 700, color: "white",
            marginBottom: 48, maxWidth: 600 }}>
            中国领先的贷款评分与报告平台
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 0 }}>
            {featureCards.map((f, i) => (
              <div key={i} style={{
                padding: i >= 2 ? "28px 24px 28px 0" : "0 24px 28px 0",
                borderTop: i >= 2 ? "1px solid rgba(255,255,255,0.07)" : "none",
                paddingLeft: i % 2 === 1 ? 32 : 0,
                borderLeft: i % 2 === 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
              }}>
                <div style={{ marginBottom: 14 }}>{f.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 10 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, fontWeight: 400 }}>{f.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <Link href="/evaluate" style={{
              display: "inline-block", padding: "13px 28px", borderRadius: 6,
              fontWeight: 700, fontSize: 14, background: TEAL_DARK, color: "white",
              textDecoration: "none"
            }}>
              免费注册
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3-column "更多价值" ───────────────────────────── */}
      {/* 色调：极深蓝黑（与上方亮节奏形成强对比） */}
      <section style={{ padding: "72px 24px", backgroundColor: "#080f18" }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700, color: "white",
            textAlign: "center", marginBottom: 52 }}>
            充分挖掘你的评分价值
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 40 }}>
            {threeFeatures.map((f, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>{f.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 12 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, fontWeight: 400 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 一站式账户 ────────────────────────────────────── */}
      {/* 色调：深青石绿（对应 ClearScore 这里的深青色背景） */}
      <section style={{ padding: "72px 24px", backgroundColor: "#0b2535" }}>
        <div className="max-w-5xl mx-auto"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div className="hidden md:flex" style={{ justifyContent: "center" }}>
            <AccountsPhone />
          </div>
          <div>
            <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700, color: "white", marginBottom: 32 }}>
              一眼看清所有信用账户
            </h2>
            {[
              { title: "汇总你的借贷情况", desc: "信用卡、贷款、通讯账户——所有余额与还款状态，一屏呈现。" },
              { title: "逐一监控每个账户", desc: "点击任意账户，查看最新余额、信用利用率及还款记录详情。" },
              { title: "全览历史还款记录", desc: "所有账户的还款记录一目了然，轻松掌握你的信用健康全貌。" },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, fontWeight: 400 }}>{item.desc}</div>
              </div>
            ))}
            <Link href="/evaluate" style={{
              display: "inline-block", padding: "13px 26px", borderRadius: 6,
              fontWeight: 700, fontSize: 14, background: TEAL_DARK, color: "white", textDecoration: "none"
            }}>
              查看我的账户
            </Link>
          </div>
        </div>
      </section>

      {/* ── 身份保护 ──────────────────────────────────────── */}
      {/* 色调：深靛紫（与上方青绿色形成明显色相差异） */}
      <section style={{ padding: "72px 24px", backgroundColor: "#16112e" }}>
        <div className="max-w-5xl mx-auto"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700, color: "white", marginBottom: 16 }}>
              保护你的信用评分与身份安全
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.8, fontWeight: 400, marginBottom: 32 }}>
              我们实时监控你的征信报告，发现异常立即提醒，让你高枕无忧。以下是我们的工作方式：
            </p>
            {[
              { step: "第一步", desc: "注册并验证邮箱后，即可免费开启征信监控服务，守护你的信用安全。" },
              { step: "第二步", desc: "我们实时监控征信报告，一旦出现异常查询或新账户开立，立即推送提醒，帮你第一时间察觉可能的身份盗用风险。" },
              { step: "第三步", desc: "升级至「护盾 Plus」，享受每日更新、深度监控、保险保障及 24 小时专属热线，给你更全面的安全防护。" },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: TEAL, marginBottom: 6 }}>{item.step}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontWeight: 400 }}>{item.desc}</div>
              </div>
            ))}
            <Link href="/protect" style={{
              display: "inline-block", padding: "13px 26px", borderRadius: 6,
              fontWeight: 700, fontSize: 14, background: TEAL_DARK, color: "white", textDecoration: "none"
            }}>
              立即保护我的评分
            </Link>
          </div>
          <div>
            {/* protect mockup */}
            <div style={{ borderRadius: 20, background: "rgba(0,212,200,0.06)",
              border: "1px solid rgba(0,212,200,0.15)", padding: "24px 20px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 20 }}>你的护盾状态</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                {[
                  { icon: "📋", label: "征信报告监控" },
                  { icon: "🔍", label: "暗网监控" },
                  { icon: "🛡️", label: "保险保障（Plus）" },
                  { icon: "📞", label: "24小时热线（Plus）" },
                ].map(item => (
                  <div key={item.label} style={{ padding: "14px 12px", borderRadius: 12, textAlign: "center",
                    background: "rgba(0,212,200,0.08)", border: "1px solid rgba(0,212,200,0.15)" }}>
                    <div style={{ fontSize: 22, marginBottom: 8 }}>{item.icon}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", lineHeight: 1.4 }}>{item.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "14px", borderRadius: 10, background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>最新变动</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
                  检测到 1 次新的征信查询 — 已核实为本人授权
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA card on photo ─────────────────────────────── */}
      <section style={{ position: "relative", padding: "80px 24px", overflow: "hidden" }}>
        <img src="/hero.avif" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", filter: "brightness(0.4)" }} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "rgba(15,23,36,0.88)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 20, padding: "48px 52px", maxWidth: 500, width: "100%", textAlign: "center",
            backdropFilter: "blur(20px)" }}>
            <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700, color: "white", marginBottom: 12 }}>
              立即开始管理你的信用健康
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 28, lineHeight: 1.7, fontWeight: 400 }}>
              加入已经信任智贷通的 500 万用户，共同掌控自己的财务未来。
            </p>
            <Link href="/evaluate" style={{
              display: "inline-block", padding: "14px 36px", borderRadius: 8,
              fontWeight: 700, fontSize: 15, background: TEAL_DARK, color: "white", textDecoration: "none"
            }}>
              免费注册
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      {/* 色调：中深蓝灰（对应 ClearScore 的浅灰 FAQ 区，我们用中性暗色） */}
      <section style={{ padding: "72px 24px", backgroundColor: "#111c2a" }}>
        <div className="max-w-3xl mx-auto">
          <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700, color: "white", marginBottom: 36 }}>
            常见问题
          </h2>
          <FAQ />
          <div style={{ marginTop: 36 }}>
            <Link href="/evaluate" style={{
              display: "inline-block", padding: "13px 28px", borderRadius: 6,
              fontWeight: 700, fontSize: 14, background: TEAL_DARK, color: "white", textDecoration: "none"
            }}>
              免费注册
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer style={{ padding: "56px 24px 32px", backgroundColor: "#060d14",
        borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            {/* brand */}
            <div>
              <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, textDecoration: "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, border: "2px solid white",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontSize: 12, fontWeight: 800 }}>智</span>
                </div>
                <span style={{ color: "white", fontWeight: 700, fontSize: 16 }}>智贷通</span>
              </Link>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", lineHeight: 1.8 }}>
                智贷通科技有限公司<br/>
                中国人民银行备案机构<br/>
                ICP 备 XXXXXXXX 号
              </p>
            </div>
            {/* links */}
            {[
              { title: "发现", links: ["信用评分与报告","信用健康","信用卡","贷款","资金支持","身份保护"] },
              { title: "公司", links: ["关于我们","招聘","媒体合作","联系我们","帮助中心"] },
              { title: "法律", links: ["隐私政策","服务条款","Cookie 政策","监管说明"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: 16 }}>
                  {col.title}
                </div>
                {col.links.map(link => (
                  <div key={link} style={{ marginBottom: 10 }}>
                    <Link href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.55)",
                      textDecoration: "none", fontWeight: 400 }}>
                      {link}
                    </Link>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24,
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
              © 2025 智贷通科技有限公司 · 保留所有权利 · 智贷通是信贷中介，不是直接贷款机构
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["微信","微博","抖音"].map(s => (
                <div key={s} style={{ padding: "6px 14px", borderRadius: 20,
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
