"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const FONT  = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK  = "#16202e";
const TEAL  = "#00d4c8";
const TEAL_BG   = "linear-gradient(160deg,#163444 0%,#1c4556 50%,#163444 100%)";
const BLUE_BG   = "linear-gradient(160deg,#162840 0%,#1d3656 50%,#162840 100%)";
const PURPLE_BG = "linear-gradient(135deg,#2a1850 0%,#3d206a 35%,#2a0a52 65%,#1e1238 100%)";

/* ─── Nav ─────────────────────────────────────────────────────── */
export function SiteNav() {
  const LINKS = [
    { label: "评分与报告", href: "/credit-score" },
    { label: "信用健康",   href: "/credit-health" },
    { label: "信用产品",   href: "/products" },
    { label: "贷款",       href: "/evaluate" },
    { label: "资金支持",   href: "/boost" },
    { label: "身份保护",   href: "/protect" },
    { label: "关于我们",   href: "/about" },
    { label: "学习",       href: "/learn" },
  ];
  return (
    <nav className="sticky top-0 z-50"
      style={{ backgroundColor: DARK, borderBottom: "1px solid rgba(255,255,255,0.06)", fontFamily: FONT }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded border-2 border-white flex items-center justify-center">
            <span className="text-white text-xs font-extrabold">智</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">智贷通</span>
        </Link>
        <div className="hidden lg:flex items-center gap-6">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href}
              className="text-white/70 hover:text-white text-sm font-medium transition-colors whitespace-nowrap">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <Link href="/login" className="text-white/80 hover:text-white text-sm font-semibold transition-colors">注册</Link>
          <Link href="/login"
            className="text-sm font-semibold px-5 py-2 rounded-md border border-white/60 text-white hover:bg-white/10 transition-all">
            登录
          </Link>
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero Score Ring — glass disc, visible number ────────────── */
function HeroScoreRing() {
  const R = 158, C = 200, SIZE = 400;
  const circ  = 2 * Math.PI * R;
  const filled = circ * 0.80;
  return (
    <div style={{ position: "relative", width: SIZE, height: SIZE }}>
      {/* outer atmospheric haze */}
      <div style={{ position: "absolute", inset: -20, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,200,0.12) 0%, transparent 65%)" }} />
      {/* glass backing disc */}
      <div style={{ position: "absolute", inset: 28, borderRadius: "50%",
        background: "rgba(6,16,28,0.62)",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow: "inset 0 0 40px rgba(0,0,0,0.4)" }} />

      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="ag" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#00b8aa" />
            <stop offset="60%"  stopColor="#00d4c8" />
            <stop offset="100%" stopColor="#4ae8e0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        {/* track */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="15"/>
        {/* teal arc */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="url(#ag)" strokeWidth="15"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circ - filled}`}
          strokeDashoffset={circ * 0.25}
          transform={`rotate(-90 ${C} ${C})`}
          filter="url(#glow)" />
        {/* small icon circle at arc start */}
        <circle cx={C} cy={C - R} r={11} fill="#1a3a50" stroke={TEAL} strokeWidth="1.5"/>
        <rect x={C-4.5} y={C-R-4.5} width="9" height="9" rx="1.2"
          fill="none" stroke={TEAL} strokeWidth="1.3"/>
      </svg>

      {/* centred label + number + badge */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.2em",
          fontWeight: 700, textTransform: "uppercase", marginBottom: 6, fontFamily: FONT }}>
          信用评分
        </div>
        <div style={{ fontSize: 94, fontWeight: 800, color: "white", lineHeight: 1, fontFamily: FONT }}>
          757
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4, fontFamily: FONT }}>
          满分 1000
        </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 5,
          padding: "5px 14px", borderRadius: 20, background: TEAL }}>
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M5.5 9V2M2 5.5l3.5-3.5 3.5 3.5" stroke="#0d1a28"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: 12, color: "#0d1a28", fontWeight: 700, fontFamily: FONT }}>
            20分
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Credit Health Mockup — stacked floating cards ────────────── */
function CreditHealthMockup() {
  return (
    <div style={{ position: "relative", width: 420, height: 360 }}>
      {/* back: phone-style card with mountain scene + score */}
      <div style={{
        position: "absolute", right: 0, top: 20, width: 200, height: 260,
        borderRadius: 20, overflow: "hidden",
        background: "linear-gradient(180deg,#5a7a8a 0%,#3a5260 40%,#1a2e3a 100%)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)", transform: "rotate(2deg)",
      }}>
        {/* mountain silhouette */}
        <svg viewBox="0 0 200 260" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <polygon points="0,260 80,140 160,260" fill="#1e3040" opacity="0.9"/>
          <polygon points="60,260 140,110 220,260" fill="#162838" opacity="0.85"/>
          <polygon points="130,260 190,150 260,260" fill="#1e3040" opacity="0.9"/>
          {/* water reflection */}
          <rect x="0" y="200" width="200" height="60" fill="#1a2838" opacity="0.6"/>
        </svg>
        {/* score overlay */}
        <div style={{ position: "absolute", bottom: 16, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ fontSize: 38, fontWeight: 800, color: "white", lineHeight: 1, fontFamily: FONT }}>797</div>
          <div style={{ fontSize: 10, color: TEAL, fontWeight: 600, marginTop: 2 }}>▲ +20  满分 1000</div>
        </div>
        {/* mobile status bar */}
        <div style={{ position: "absolute", top: 10, left: 0, right: 0, display: "flex", justifyContent: "space-between", padding: "0 14px" }}>
          <span style={{ fontSize: 9, color: "white", fontWeight: 600 }}>10:10</span>
          <div style={{ display: "flex", gap: 3 }}>
            <svg width="12" height="9" viewBox="0 0 12 9" fill="rgba(255,255,255,0.7)">
              <rect x="0" y="5" width="2.5" height="4" rx="0.5"/>
              <rect x="3.2" y="3" width="2.5" height="6" rx="0.5"/>
              <rect x="6.4" y="1" width="2.5" height="8" rx="0.5"/>
              <rect x="9.5" y="0" width="2" height="9" rx="0.5"/>
            </svg>
          </div>
        </div>
      </div>

      {/* front left: Credit card overview */}
      <div style={{
        position: "absolute", left: 0, top: 10, width: 200,
        background: "white", borderRadius: 18, padding: "16px 16px 14px",
        boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#374151" }}>信用卡</span>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="#9CA3AF">
            <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9z"/>
          </svg>
        </div>
        <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>总余额</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", lineHeight: 1, fontFamily: FONT }}>¥6,800</div>
        <div style={{ fontSize: 10, color: "#9CA3AF", margin: "3px 0 8px" }}>已用额度 25%</div>
        <div style={{ height: 4, background: "#F3F4F6", borderRadius: 9 }}>
          <div style={{ height: 4, width: "25%", background: TEAL, borderRadius: 9 }}/>
        </div>
        <div style={{ fontSize: 10, color: "#00a896", marginTop: 8, fontWeight: 600 }}>✓ 1 条新更新</div>
      </div>

      {/* pink: lender risk */}
      <div style={{
        position: "absolute", right: 0, bottom: 0, width: 150,
        background: "#fde8ef", borderRadius: 16, padding: "12px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#be185d", marginBottom: 2 }}>贷款机构风险</div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#9d174d", lineHeight: 1, fontFamily: FONT }}>8</div>
        <div style={{ fontSize: 10, color: "#db2777" }}>条交易记录</div>
      </div>

      {/* bottom: disposable income */}
      <div style={{
        position: "absolute", left: 30, bottom: 0, width: 156,
        background: "#e8f4f0", borderRadius: 16, padding: "12px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#065f46", marginBottom: 2 }}>可支配收入</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#064e3b", lineHeight: 1, fontFamily: FONT }}>¥4,200</div>
        <div style={{ fontSize: 10, color: "#047857", marginTop: 2 }}>月均净余额</div>
      </div>
    </div>
  );
}

/* ─── Debt Chart Mockup ────────────────────────────────────────── */
function DebtChartMockup() {
  return (
    <div style={{ position: "relative", width: 420, height: 340 }}>
      {/* main dark teal debt card */}
      <div style={{
        position: "absolute", left: 0, top: 0, width: 280, height: 240,
        background: "linear-gradient(145deg,#0f3040,#1a4556)",
        borderRadius: 20, padding: "20px 20px 14px",
        boxShadow: "0 16px 48px rgba(0,0,0,0.5)",
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.55)", marginBottom: 12 }}>你的总负债</div>
        {/* mini line chart */}
        <div style={{ height: 100, marginBottom: 14 }}>
          <svg viewBox="0 0 240 90" style={{ width: "100%", height: "100%" }}>
            <defs>
              <linearGradient id="debtFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={TEAL} stopOpacity="0.25"/>
                <stop offset="100%" stopColor={TEAL} stopOpacity="0"/>
              </linearGradient>
            </defs>
            {/* grid lines */}
            {[0,30,60,90].map(y=>(
              <line key={y} x1="0" y1={y} x2="240" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
            ))}
            {/* Y axis labels */}
            <text x="0" y="8"  fontSize="7" fill="rgba(255,255,255,0.3)">¥20k</text>
            <text x="0" y="38" fontSize="7" fill="rgba(255,255,255,0.3)">¥14k</text>
            <text x="0" y="68" fontSize="7" fill="rgba(255,255,255,0.3)">¥8k</text>
            {/* area fill */}
            <path d="M20,75 C55,70 90,58 130,42 C170,26 200,18 230,14 L230,90 L20,90 Z"
              fill="url(#debtFill)"/>
            {/* line */}
            <path d="M20,75 C55,70 90,58 130,42 C170,26 200,18 230,14"
              fill="none" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round"/>
            {/* dot at end */}
            <circle cx="230" cy="14" r="4" fill={TEAL}/>
            {/* x labels */}
            {[["8月","20"],["9月","80"],["10月","140"],["今天","220"]].map(([l,x])=>(
              <text key={l} x={x} y="88" fontSize="7" fill="rgba(255,255,255,0.4)" textAnchor="middle">{l}</text>
            ))}
          </svg>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "white", lineHeight: 1, fontFamily: FONT }}>¥128,000</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>总余额</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 10px",
            background: "rgba(0,212,200,0.18)", borderRadius: 12 }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 9V1M1 5l4 4 4-4" stroke={TEAL} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 10, color: TEAL, fontWeight: 700 }}>持续下降</span>
          </div>
        </div>
      </div>

      {/* behind: credit score chart */}
      <div style={{
        position: "absolute", right: 0, top: 40, width: 200, height: 220,
        background: "white", borderRadius: 18, padding: "14px 16px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)", opacity: 0.92,
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#374151", marginBottom: 8 }}>你的信用评分</div>
        <svg viewBox="0 0 170 100" style={{ width: "100%", height: 100 }}>
          <defs>
            <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d4c8" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="#00d4c8" stopOpacity="0"/>
            </linearGradient>
          </defs>
          {[20,50,80].map(y=>(
            <line key={y} x1="0" y1={y} x2="170" y2={y} stroke="#F3F4F6" strokeWidth="1"/>
          ))}
          <text x="0" y="8"  fontSize="6" fill="#9CA3AF">800</text>
          <text x="0" y="38" fontSize="6" fill="#9CA3AF">600</text>
          <text x="0" y="68" fontSize="6" fill="#9CA3AF">400</text>
          <path d="M10,80 C35,75 55,65 80,52 C105,39 130,30 160,20"
            fill="url(#scoreFill)" stroke="none"/>
          <path d="M10,80 C35,75 55,65 80,52 C105,39 130,30 160,20"
            fill="none" stroke="#00d4c8" strokeWidth="2"/>
          {["3M","6M","1Y"].map((l,i)=>(
            <text key={l} x={20+i*65} y="98" fontSize="6" fill="#9CA3AF" textAnchor="middle">{l}</text>
          ))}
        </svg>
        {/* debt circle widget */}
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ position: "relative", width: 52, height: 52 }}>
            <svg viewBox="0 0 52 52" width="52" height="52">
              <circle cx="26" cy="26" r="22" fill="none" stroke="#F3F4F6" strokeWidth="5"/>
              <circle cx="26" cy="26" r="22" fill="none" stroke={TEAL} strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2*Math.PI*22*0.72} ${2*Math.PI*22*0.28}`}
                strokeDashoffset={2*Math.PI*22*0.25}
                transform="rotate(-90 26 26)"/>
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 9, fontWeight: 800, color: "#111827", fontFamily: FONT }}>
              797
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#111827", fontFamily: FONT }}>总负债</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#111827", fontFamily: FONT }}>¥128,000</div>
            <div style={{ fontSize: 9, color: "#9CA3AF" }}>持续下降中</div>
          </div>
        </div>
      </div>

      {/* bottom manage pill */}
      <div style={{
        position: "absolute", left: 170, bottom: 0,
        background: TEAL, borderRadius: 12, padding: "6px 14px",
        display: "flex", alignItems: "center", gap: 5,
      }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M6 2v8" stroke="#0d1a28" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: 10, fontWeight: 700, color: "#0d1a28", fontFamily: FONT }}>管理负债</span>
      </div>
    </div>
  );
}

/* ─── Repayment Mockup — phone frame ─────────────────────────── */
function RepaymentAppMockup() {
  return (
    <div style={{ position: "relative", width: 260, height: 460 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 36, border: "4px solid rgba(255,255,255,0.18)",
        background: "#f9fafb", overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }}>
        {/* status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "12px 20px 6px", background: "white" }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#111" }}>10:10</span>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="#555">
            <rect x="0" y="6" width="3" height="4" rx="0.5"/>
            <rect x="4" y="4" width="3" height="6" rx="0.5"/>
            <rect x="8" y="2" width="3" height="8" rx="0.5"/>
            <rect x="12" y="0" width="2" height="10" rx="0.5"/>
          </svg>
        </div>
        {/* dynamic island */}
        <div style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)",
          width: 80, height: 22, background: "#000", borderRadius: 11 }}/>
        {/* content */}
        <div style={{ padding: "4px 16px 0", background: "white" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 10 }}>还款模拟器</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 9, color: "#9CA3AF" }}>总负债</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#111827", fontFamily: FONT }}>¥128,000</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 8, color: "#9CA3AF", fontWeight: 600 }}>○ 当前还清日期</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#374151" }}>2031年3月</div>
              <div style={{ fontSize: 8, color: "#10b981", fontWeight: 600, marginTop: 2 }}>● 新还清日期</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#374151" }}>2029年6月</div>
            </div>
          </div>
          {/* chart */}
          <div style={{ height: 76, marginBottom: 10 }}>
            <svg viewBox="0 0 220 70" style={{ width: "100%", height: "100%" }}>
              <path d="M0,62 C35,56 70,46 110,30 C150,14 185,8 220,5"
                fill="none" stroke="#E5E7EB" strokeWidth="2"/>
              <path d="M0,62 C35,52 70,40 110,22 C150,6 185,2 220,1"
                fill="none" stroke={TEAL} strokeWidth="2.5" strokeDasharray="5,3"/>
              <circle cx="0"   cy="62" r="3.5" fill="#6B7280"/>
              <circle cx="220" cy="5"  r="3"   fill="#E5E7EB"/>
              <circle cx="220" cy="1"  r="3.5" fill={TEAL}/>
              {["今天","2027","2029","2031"].map((l,i)=>(
                <text key={l} x={i*73} y="68" fontSize="8" fill="#9CA3AF" textAnchor="middle">{l}</text>
              ))}
            </svg>
          </div>
          {/* slider */}
          <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 10, color: "#6B7280" }}>每月还款额</span>
              <span style={{ fontSize: 19, fontWeight: 800, color: "#111827", fontFamily: FONT }}>¥3,200</span>
            </div>
            <div style={{ position: "relative", height: 6, background: "#F3F4F6", borderRadius: 9 }}>
              <div style={{ position: "absolute", left: "20%", right: "35%", top: 0, bottom: 0,
                background: TEAL, borderRadius: 9 }}/>
              <div style={{ position: "absolute", left: "43%", top: "50%",
                transform: "translate(-50%,-50%)", width: 16, height: 16, background: "white",
                borderRadius: "50%", border: `2.5px solid ${TEAL}`, boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}/>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#9CA3AF", marginTop: 4 }}>
              <span>¥2,000</span><span>¥5,000</span>
            </div>
          </div>
        </div>
        {/* action button */}
        <div style={{ padding: "8px 16px 16px", background: "white" }}>
          <div style={{ background: DARK, borderRadius: 10, padding: "8px 12px",
            textAlign: "center", fontSize: 11, fontWeight: 700, color: "white" }}>
            你的行动计划
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── AI Advisor Mockup ────────────────────────────────────────── */
function AIAdvisorMockup() {
  return (
    <div style={{ position: "relative", width: 340, height: 300 }}>
      {/* main card */}
      <div style={{
        position: "absolute", left: 0, top: 0, width: 280,
        background: "rgba(255,255,255,0.97)", borderRadius: 20,
        padding: "18px 18px 14px", boxShadow: "0 16px 48px rgba(0,0,0,0.35)",
      }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 12 }}>报告摘要</div>
        <div style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.7, marginBottom: 14 }}>
          你的征信报告显示有多项正面变化。你已关闭数张逾期账户，工资代发记录稳定保持 18 个月以上，整体信用风险明显降低。
        </div>
        <div style={{
          background: DARK, borderRadius: 10, padding: "8px 14px",
          textAlign: "center", fontSize: 12, fontWeight: 700, color: "white",
        }}>
          查看影响你评分的因素
        </div>
        <div style={{ textAlign: "center", fontSize: 10, color: "#9CA3AF", marginTop: 10, fontWeight: 600 }}>
          由 <span style={{ color: TEAL }}>智贷 AI</span> 驱动
        </div>
      </div>

      {/* floating AI icon card */}
      <div style={{
        position: "absolute", right: 0, top: 30, width: 100, height: 100,
        background: "linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))",
        border: "1px solid rgba(255,255,255,0.2)",
        borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center",
        backdropFilter: "blur(8px)", boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
      }}>
        <svg viewBox="0 0 48 48" width="56" height="56" fill="none">
          {/* chat bubble */}
          <rect x="6" y="6" width="36" height="28" rx="8" fill="white" opacity="0.95"/>
          <circle cx="16" cy="20" r="2.5" fill="#00d4c8"/>
          <circle cx="24" cy="20" r="2.5" fill="#00d4c8"/>
          <circle cx="32" cy="20" r="2.5" fill="#00d4c8"/>
          {/* sparkles */}
          <path d="M24 38l1.5-3 1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5z"
            fill="white" opacity="0.9"/>
        </svg>
      </div>

      {/* bottom action tag */}
      <div style={{
        position: "absolute", right: 10, bottom: 10,
        background: "rgba(255,255,255,0.12)", borderRadius: 10, padding: "6px 12px",
        border: "1px solid rgba(255,255,255,0.2)",
      }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>
          点击发现正在影响你的因素
        </div>
      </div>
    </div>
  );
}

/* ─── Offers Card Mockup ──────────────────────────────────────── */
function OffersCardMockup() {
  const offers = [
    { name: "招行闪电贷", rate: "3.6%起", tag: "预批准" },
    { name: "工行融e借",  rate: "3.9%起", tag: "预批准" },
    { name: "建行快贷",   rate: "4.2%起", tag: "预批准" },
  ];
  return (
    <div style={{ position: "relative", width: 420, height: 340 }}>
      {/* main card list */}
      <div style={{
        position: "absolute", left: 0, top: 0, width: 250,
        background: "white", borderRadius: 20, overflow: "hidden",
        boxShadow: "0 16px 48px rgba(0,0,0,0.35)",
      }}>
        <div style={{ padding: "14px 16px 6px", fontSize: 12, fontWeight: 700, color: "#374151" }}>
          信用卡 / 贷款
        </div>
        {offers.map((o, i) => (
          <div key={o.name} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
            borderTop: i > 0 ? "1px solid #F3F4F6" : "none",
          }}>
            {/* bank icon */}
            <div style={{ width: 32, height: 20, background: i === 0 ? "#d42f2f" : i === 1 ? "#c41919" : "#005bac",
              borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 8, fontWeight: 800, color: "white" }}>
                {o.name.slice(0, 2)}
              </span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#111827" }}>{o.name}</span>
                <span style={{ fontSize: 8, fontWeight: 700, padding: "1px 5px", borderRadius: 3,
                  background: "rgba(0,212,200,0.15)", color: TEAL }}>
                  {o.tag}
                </span>
              </div>
              <div style={{ fontSize: 10, color: "#9CA3AF" }}>{o.rate}</div>
            </div>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M4 7h6M7 4l3 3-3 3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        ))}
      </div>

      {/* floating: Car Finance card */}
      <div style={{
        position: "absolute", right: 0, top: 0, width: 130,
        background: "linear-gradient(145deg,#ffe4d0,#ffd0c0)",
        borderRadius: 16, padding: "12px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M3 13l2-6h14l2 6v5H3v-5z" stroke="#c05020" strokeWidth="1.5"/>
          <circle cx="7" cy="18" r="2" stroke="#c05020" strokeWidth="1.5"/>
          <circle cx="17" cy="18" r="2" stroke="#c05020" strokeWidth="1.5"/>
        </svg>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#7c2d12", marginTop: 6 }}>汽车贷款</div>
      </div>

      {/* floating: Personal loan card */}
      <div style={{
        position: "absolute", right: 0, top: 110, width: 130,
        background: "linear-gradient(145deg,#dde8f8,#ccdaea)",
        borderRadius: 16, padding: "12px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="7" r="4" stroke="#1e40af" strokeWidth="1.5"/>
          <path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="#1e40af" strokeWidth="1.5"/>
          <path d="M16 11l2 2 4-4" stroke="#1e40af" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#1e3a8a", marginTop: 6 }}>消费贷款</div>
      </div>

      {/* Triple Lock badge */}
      <div style={{
        position: "absolute", left: 50, bottom: 0, width: 160,
        background: "linear-gradient(135deg,#0f3040,#1a4556)",
        borderRadius: 16, padding: "12px 16px",
        display: "flex", alignItems: "center", gap: 10,
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
      }}>
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none">
          <path d="M14 2L3 7v6c0 6.1 4.7 11.8 11 13 6.3-1.2 11-6.9 11-13V7L14 2z" fill={TEAL}/>
          <path d="M9 14l3 3 7-7" stroke="#0d1a28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, color: "white", lineHeight: 1 }}>三重保障</div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>已认证</div>
        </div>
        <div style={{ marginLeft: "auto", padding: "3px 8px", borderRadius: 6,
          background: "rgba(0,212,200,0.25)", fontSize: 8, fontWeight: 700, color: TEAL }}>
          预批准
        </div>
      </div>
    </div>
  );
}

/* ─── Protect Mockup — phone frame ────────────────────────────── */
function ProtectAppMockup() {
  return (
    <div style={{ position: "relative", width: 280, height: 460 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 36, border: "4px solid rgba(255,255,255,0.18)",
        background: "linear-gradient(160deg,#1a2a3e,#2a3a52)",
        overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }}>
        {/* status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "12px 20px 4px" }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "white" }}>10:10</span>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.6)" }}>WiFi 🔋</span>
        </div>
        {/* dynamic island */}
        <div style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)",
          width: 80, height: 22, background: "#000", borderRadius: 11 }}/>

        <div style={{ padding: "8px 16px 0" }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginBottom: 14, fontWeight: 600 }}>
            你的保护状态
          </div>
          {/* 4 icons */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 16 }}>
            {[
              { path: "M4 4a2 2 0 012-2h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V4z M4 10h16 M10 22V10", label: "征信\n监控" },
              { path: "M12 3a9 9 0 100 18A9 9 0 0012 3z M3 12h18 M12 3a6 6 0 010 18", label: "暗网\n监控" },
              { path: "M12 2L3 7v5c0 5 3.9 9.7 9 11 5.1-1.3 9-6 9-11V7z", label: "保险\n(Plus)" },
              { path: "M22 17v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1.2.4 2.3.7 3.4a2 2 0 01-.4 2.1L8.1 10.5a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c1.1.4 2.2.6 3.4.7A2 2 0 0122 16z", label: "24/7\n热线" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%",
                  background: `rgba(0,212,200,0.15)`,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={TEAL} strokeWidth="1.8">
                    <path d={item.path}/>
                  </svg>
                </div>
                <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.45)", textAlign: "center",
                  lineHeight: 1.4, whiteSpace: "pre-line" }}>{item.label}</span>
              </div>
            ))}
          </div>

          {/* mountain scene */}
          <div style={{ height: 94, borderRadius: 14, overflow: "hidden", position: "relative", marginBottom: 12,
            background: "linear-gradient(to bottom,#1a2e42 0%,#0e1e2e 100%)" }}>
            {[10,50,80,120,160,200,230].map((x,i)=>(
              <div key={i} style={{ position: "absolute", top: i%3===0?6:i%3===1?14:4, left: x,
                width: 2, height: 2, background: "white", borderRadius: "50%", opacity: 0.65 }}/>
            ))}
            <svg viewBox="0 0 248 94" style={{ position: "absolute", bottom: 0, width: "100%" }}>
              <polygon points="0,94 90,28 180,94" fill="#0f1e2e" opacity="0.95"/>
              <polygon points="70,94 148,18 228,94" fill="#162638" opacity="0.9"/>
              <polygon points="150,94 210,38 270,94" fill="#0f1e2e" opacity="0.95"/>
            </svg>
            <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.94)",
              borderRadius: 8, padding: "4px 8px" }}>
              <div style={{ fontSize: 8, color: "#9CA3AF" }}>号码已找到</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: "#374151" }}>138****8888</div>
            </div>
          </div>

          {/* alert */}
          <div style={{ background: "white", borderRadius: 14, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#ef4444", marginBottom: 3 }}>⚠ 需要处理</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#111827", marginBottom: 2 }}>
              在暗网中发现了新密码
            </div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>密码***123</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Testimonial photo ────────────────────────────────────────── */
function TestimonialPhoto() {
  return (
    <div style={{ position: "relative", width: 280, height: 320 }}>
      <div style={{ width: 280, height: 260, borderRadius: 18, overflow: "hidden", position: "relative",
        background: "linear-gradient(160deg,#3d5a3e 0%,#4a6741 30%,#2d4a2e 70%,#1a2e1a 100%)" }}>
        <svg viewBox="0 0 280 260" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <ellipse cx="140" cy="80" rx="90" ry="60" fill="#2a4a2b" opacity="0.5"/>
          <ellipse cx="60"  cy="100" rx="50" ry="40" fill="#3a5a3b" opacity="0.4"/>
          <ellipse cx="220" cy="90" rx="55" ry="45" fill="#2a4a2b" opacity="0.4"/>
          <rect x="0" y="200" width="280" height="60" fill="#1a2e1a" opacity="0.6"/>
          <g fill="#0d1a0d" opacity="0.75">
            <ellipse cx="105" cy="155" rx="18" ry="22"/>
            <rect x="90" y="175" width="30" height="50" rx="8"/>
            <ellipse cx="155" cy="165" rx="13" ry="15"/>
            <rect x="144" y="178" width="22" height="38" rx="6"/>
          </g>
        </svg>
        {[{x:200,y:30,r:28},{x:30,y:50,r:18},{x:250,y:80,r:14},{x:80,y:20,r:10}].map((b,i)=>(
          <div key={i} style={{ position:"absolute",left:b.x,top:b.y,width:b.r*2,height:b.r*2,
            borderRadius:"50%",background:"rgba(255,230,100,0.14)",filter:"blur(6px)" }}/>
        ))}
      </div>
      {/* Pre-approved */}
      <div style={{ position:"absolute",top:16,left:16,background:"white",borderRadius:10,
        padding:"6px 10px",display:"flex",alignItems:"center",gap:6,
        boxShadow:"0 2px 12px rgba(0,0,0,0.2)" }}>
        <div style={{ width:18,height:18,borderRadius:"50%",background:"#10b981",
          display:"flex",alignItems:"center",justifyContent:"center" }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <div style={{ fontSize:9,  color:"#6B7280" }}>预批准</div>
          <div style={{ fontSize:10, fontWeight:700, color:"#111" }}>Pre-approved</div>
        </div>
      </div>
      {/* Triple lock */}
      <div style={{ position:"absolute",bottom:60,right:0,background:"white",borderRadius:10,
        padding:"6px 10px",boxShadow:"0 2px 12px rgba(0,0,0,0.2)",
        display:"flex",alignItems:"center",gap:6 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 1L2 4v4c0 3.3 2.6 6.4 6 7 3.4-.6 6-3.7 6-7V4L8 1z" fill={TEAL}/>
        </svg>
        <div style={{ fontSize:9, fontWeight:700, color:"#00a896" }}>三重保障·已认证</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/*  MAIN PAGE                                                      */
/* ═══════════════════════════════════════════════════════════════ */
export default function Home() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT }}>
      <SiteNav />

      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section style={{ position: "relative", minHeight: "90vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        {/* real hero photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero.avif" alt="" aria-hidden="true"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center" }} />
        {/* dark overlay so text stays readable */}
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(14,24,36,0.78) 0%, rgba(14,24,36,0.45) 55%, rgba(14,24,36,0.15) 100%)" }}/>
        {/* bottom fade to page background */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
          background: "linear-gradient(to bottom, transparent, #16202e)" }}/>

        <div className="max-w-7xl mx-auto px-6 py-20 w-full relative">
          <div className="flex flex-col lg:flex-row items-center gap-0">
            {/* left text */}
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: "clamp(1.7rem,3.2vw,2.6rem)", fontWeight: 600, color: "white",
                lineHeight: 1.22, marginBottom: 20 }}>
                你的贷款评分和<br/>报告。免费，永久。
              </h1>
              <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,0.72)",
                marginBottom: 28, maxWidth: 500 }}>
                发现专为帮助你更清晰了解财务状况而设计的工具。我们是中国最专业的贷款预评估平台，已为近 160 万用户提供服务。
              </p>
              <form onSubmit={e => { e.preventDefault(); router.push("/evaluate"); }}
                style={{ display: "flex", flexWrap: "wrap", gap: 12, maxWidth: 520, marginBottom: 16 }}>
                <input type="tel" placeholder="输入你的手机号" value={phone}
                  onChange={e => setPhone(e.target.value)}
                  style={{ flex: 1, minWidth: 180, padding: "14px 20px", borderRadius: 8,
                    fontSize: 15, color: "white",
                    background: "rgba(255,255,255,0.1)", border: "1.5px solid rgba(255,255,255,0.28)",
                    outline: "none", fontFamily: FONT }}/>
                <button type="submit" style={{ padding: "14px 24px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  border: "none", cursor: "pointer", whiteSpace: "nowrap", fontFamily: FONT }}>
                  获取贷款评分
                </button>
              </form>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>我们是信用中介，而非贷款方</p>
            </div>

            {/* right: score ring */}
            <div style={{ flexShrink: 0 }}>
              <HeroScoreRing />
            </div>
          </div>
        </div>
      </section>

      {/* ══ LENDER LOGOS ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#111827", padding: "36px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.7)", fontWeight: 400, fontSize: 14, marginBottom: 24 }}>
            你的产品由 90 多家行业领先银行和机构提供支持
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            {["招行","工行","建行","平安","浦发","中信","光大","民生"].map(b => (
              <div key={b} style={{ width: 60, height: 60, borderRadius: "50%",
                background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.72)",
                border: "1px solid rgba(255,255,255,0.12)" }}>
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ AWARDS ════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#111827", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "26px 24px" }}>
        <div className="max-w-6xl mx-auto" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 36 }}>
          {[
            { award: "全球金融科技大奖",  sub: "年度最佳金融科技企业" },
            { award: "金融创新突破奖",    sub: "最佳个人财务公司" },
            { award: "AltFi 大奖",        sub: "年度消费金融科技" },
            { award: "中国金融App奖",     sub: "最佳网站或应用" },
          ].map(a => (
            <div key={a.award} style={{ display: "flex", alignItems: "center", gap: 10,
              color: "rgba(255,255,255,0.38)" }}>
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M5 23C2 19 2 9 5 5c2 4 2 8 2 10" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                <path d="M25 23C28 19 28 9 25 5c-2 4-2 8-2 10" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                <line x1="15" y1="25" x2="15" y2="29" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4"/>
              </svg>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>{a.award}</div>
                <div style={{ fontSize: 10 }}>{a.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ FEATURE 1: Credit Health ══════════════════════════════ */}
      <section style={{ background: TEAL_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.35rem,2.4vw,1.95rem)", fontWeight: 600, color: "white",
                lineHeight: 1.28, marginBottom: 18 }}>
                了解你的<br/>信用健康状况
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.65)",
                marginBottom: 26, maxWidth: 460 }}>
                信用健康意味着看到更全面的图景。了解你的征信评分、征信报告和信用历史如何影响贷款机构对你的看法，找到提升途径，获得你应得的贷款额度。
              </p>
              <Link href="/credit-health"
                style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  textDecoration: "none", fontFamily: FONT }}>
                激活信用健康功能
              </Link>
            </div>
            <div style={{ flexShrink: 0 }}>
              <CreditHealthMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURE 2: Debt / Borrowing ═══════════════════════════ */}
      <section style={{ background: BLUE_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.35rem,2.4vw,1.95rem)", fontWeight: 600, color: "white",
                lineHeight: 1.28, marginBottom: 18 }}>
                清晰了解你的<br/>借贷状况
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.65)",
                marginBottom: 26, maxWidth: 460 }}>
                你的负债概览是一个客观公正的数字，根据征信报告上的贷款和信用卡分解借贷情况。通过时间轴帮助你了解变化，理解良好的信用习惯如何塑造你的故事。
              </p>
              <Link href="/credit-health"
                style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  textDecoration: "none", fontFamily: FONT }}>
                查看我的借贷情况
              </Link>
            </div>
            <div style={{ flexShrink: 0 }}>
              <DebtChartMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ══ PRODUCT ELIGIBILITY ═══════════════════════════════════ */}
      <section style={{ backgroundColor: "#0e1a28", padding: "72px 24px" }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.85)", marginBottom: 22 }}>
            查看你能申请哪些产品
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" width="28" height="28"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>, label: "信用卡", href: "/products" },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" width="28" height="28"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>, label: "消费贷款", href: "/evaluate" },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" width="28" height="28"><path d="M3 13l2-6h14l2 6v5H3v-5z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>, label: "汽车贷款", href: "/products" },
            ].map(p => (
              <Link key={p.label} href={p.href} style={{ textDecoration: "none" }}>
                <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 16, padding: "28px 24px",
                  display: "flex", flexDirection: "column", gap: 14, cursor: "pointer",
                  transition: "background 0.2s" }}>
                  {p.icon}
                  <span style={{ fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.9)" }}>{p.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIAL ═══════════════════════════════════════════ */}
      <section style={{ background: "#0e1a28", padding: "80px 24px" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 20 }}>
                用户怎么说
              </p>
              <blockquote style={{ fontSize: "clamp(1rem,1.9vw,1.4rem)", fontWeight: 500,
                color: "white", fontStyle: "italic", lineHeight: 1.65, marginBottom: 20 }}>
                "帮助我将评分提升到了一个申请贷款不再令人焦虑的程度。我们现在充满信心地去申请。— 小张"
              </blockquote>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.32)" }}>
                *预批准并不总是保证获批，最终取决于银行对您信用状况的审核。
              </p>
            </div>
            <div style={{ flexShrink: 0 }}>
              <TestimonialPhoto />
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURE 3: Personalised Offers ═══════════════════════ */}
      <section style={{ background: TEAL_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.35rem,2.4vw,1.95rem)", fontWeight: 600, color: "white",
                lineHeight: 1.28, marginBottom: 18 }}>
                简化、个性化的<br/>精准推荐
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.65)",
                marginBottom: 10, maxWidth: 460 }}>
                无论你在寻找消费贷款、信用卡还是汽车贷款，都可以在一个地方搜索、比较和申请。你甚至可以通过我们的三重保障预评估，从一开始就充满信心地出发。
              </p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", marginBottom: 32, maxWidth: 420 }}>
                *预批准并不总是保证获批，最终取决于银行对您信用状况的审核。
              </p>
              <Link href="/evaluate"
                style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  textDecoration: "none", fontFamily: FONT }}>
                查看我的个性化推荐
              </Link>
            </div>
            <div style={{ flexShrink: 0 }}>
              <OffersCardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURE 4: Repayment Simulator ════════════════════════ */}
      <section style={{ background: BLUE_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.35rem,2.4vw,1.95rem)", fontWeight: 600, color: "white",
                lineHeight: 1.28, marginBottom: 18 }}>
                发现你的<br/>还款日期
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.65)",
                marginBottom: 26, maxWidth: 460 }}>
                使用还款模拟器预测你的还清日期。调整每月还款金额，找到适合自己的平衡点，努力将那个日期提前。
              </p>
              <Link href="/evaluate"
                style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  textDecoration: "none", fontFamily: FONT }}>
                试试还款模拟器
              </Link>
            </div>
            <div style={{ flexShrink: 0 }}>
              <RepaymentAppMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURE 5: AI Advisor ═════════════════════════════════ */}
      <section style={{ background: PURPLE_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.35rem,2.4vw,1.95rem)", fontWeight: 600, color: "white",
                lineHeight: 1.28, marginBottom: 18 }}>
                AI 驱动的智能<br/>贷款顾问
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.65)",
                marginBottom: 26, maxWidth: 460 }}>
                快速了解你征信报告的变化。智贷 AI 为你创建一份报告摘要，让你专注于最重要的事。它快速、清晰，专为你量身打造。
              </p>
              <Link href="/evaluate"
                style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  textDecoration: "none", fontFamily: FONT }}>
                向 AI 顾问提问
              </Link>
            </div>
            <div style={{ flexShrink: 0 }}>
              <AIAdvisorMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ══ FEATURE 6: Identity / Protect ════════════════════════ */}
      <section style={{ background: TEAL_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.35rem,2.4vw,1.95rem)", fontWeight: 600, color: "white",
                lineHeight: 1.28, marginBottom: 18 }}>
                了解你的<br/>身份是安全的
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.65)",
                marginBottom: 26, maxWidth: 460 }}>
                注册智贷通即可自动获得保护功能。我们将查找与你手机号关联的任何泄露密码并及时通知你。让你安心，你的身份受到保护，免遭诈骗。
              </p>
              <Link href="/protect"
                style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8,
                  fontWeight: 700, fontSize: 14, background: "white", color: DARK,
                  textDecoration: "none", fontFamily: FONT }}>
                免费注册
              </Link>
            </div>
            <div style={{ flexShrink: 0 }}>
              <ProtectAppMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY US — 3 COLUMNS ════════════════════════════════════ */}
      <section style={{ backgroundColor: "#111827", padding: "80px 24px" }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: "clamp(1.1rem,2vw,1.6rem)", fontWeight: 600, color: "white",
            marginBottom: 44 }}>
            中国 #1 贷款预评估平台
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 0 }}>
            {[
              {
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" width="24" height="24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M6.7 19.4a6 6 0 0110.6 0"/></svg>,
                title: "清晰了解你的财务状况",
                body: "我们直观的报告帮助你准确了解自己的信用状况。查询不会影响你的评分。"
              },
              {
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" width="24" height="24"><path d="M20 7L10 17l-5-5"/></svg>,
                title: "自信地申请贷款",
                body: "我们搜索市场，让你无需费力。你可以比较任意数量的产品，查看通过率，而不影响你的评分。"
              },
              {
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4" width="24" height="24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>,
                title: "全程获得支持",
                body: "跟踪你的征信评分，了解借贷情况，随时获得帮助——永久免费。"
              },
            ].map((col, i) => (
              <div key={i} style={{
                borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
                paddingLeft: i > 0 ? 32 : 0, paddingRight: 32, paddingBottom: 8,
              }}>
                <div style={{ marginBottom: 16 }}>{col.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "white", marginBottom: 10, lineHeight: 1.4 }}>
                  {col.title}
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.52)", lineHeight: 1.9 }}>
                  {col.body}
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.22)", marginTop: 40 }}>
            基于 Sensor Tower 2025 年预估移动使用数据。
          </p>
        </div>
      </section>

      {/* ══ APP DOWNLOAD ══════════════════════════════════════════ */}
      <section style={{ background: TEAL_BG, padding: "96px 24px" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "white",
                lineHeight: 1.1, marginBottom: 16, letterSpacing: "-0.02em" }}>
                立即下载智贷通 App
              </h2>
              <p style={{ fontWeight: 400, fontSize: 14, color: "rgba(255,255,255,0.62)", marginBottom: 28 }}>
                加入另外 160 万用户的行列。
              </p>

              {/* QR card */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: 16, borderRadius: 16,
                padding: 16, background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.1)",
                marginBottom: 24 }}>
                <div style={{ width: 60, height: 60, background: "white", borderRadius: 10,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 40 40" style={{ width: 48, height: 48 }}>
                    <rect x="1" y="1" width="12" height="12" rx="1.5" fill="none" stroke="#111827" strokeWidth="2"/>
                    <rect x="4" y="4" width="6" height="6" fill="#111827"/>
                    <rect x="27" y="1" width="12" height="12" rx="1.5" fill="none" stroke="#111827" strokeWidth="2"/>
                    <rect x="30" y="4" width="6" height="6" fill="#111827"/>
                    <rect x="1" y="27" width="12" height="12" rx="1.5" fill="none" stroke="#111827" strokeWidth="2"/>
                    <rect x="4" y="30" width="6" height="6" fill="#111827"/>
                    {[[16,1],[18,1],[16,4],[20,4],[18,7],[16,10],[20,10],[16,13],[20,13],
                      [1,16],[4,16],[7,16],[10,16],[13,16],[18,16],[22,16],[25,16],[28,16],[31,16],
                      [16,18],[20,18],[25,18],[31,18],[16,22],[18,22],[22,22],[25,22],[28,22],
                      [25,25],[28,25],[31,25],[16,28],[22,28],[28,28],[31,28],
                      [16,31],[19,31],[25,31],[28,31],[16,34],[22,34],[25,34],[31,34],
                    ].map(([x,y],i) => <rect key={i} x={x} y={y} width="2.5" height="2.5" fill="#111827"/>)}
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "white" }}>下载 App</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>适用于 iOS 和 Android</div>
                </div>
              </div>

              {/* store ratings */}
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  { store: "App Store",   rating: "4.8", reviews: "17万条评价",  icon: "🍎" },
                  { store: "Google Play", rating: "4.4", reviews: "7.9万条评价", icon: "▶" },
                ].map(s => (
                  <div key={s.store} style={{ borderRadius: 12, padding: "10px 14px",
                    background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span>{s.icon}</span>
                      <span style={{ fontWeight: 700, fontSize: 13, color: "white" }}>{s.store}</span>
                      <span style={{ fontWeight: 800, color: "white" }}>{s.rating}</span>
                    </div>
                    <div style={{ color: "#facc15", fontSize: 13 }}>★★★★½</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{s.reviews}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* phone mockup */}
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: 210, height: 420, borderRadius: 40, border: "4px solid rgba(255,255,255,0.2)",
                overflow: "hidden", background: "linear-gradient(to bottom,#1a2a3a,#2a4a5a)",
                position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 20px 4px",
                  fontSize: 11, color: "white" }}>
                  <span>10:10</span>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>WiFi 🔋</span>
                </div>
                <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
                  width: 72, height: 22, background: "black", borderRadius: "0 0 14px 14px" }}/>
                <div style={{ padding: "16px 16px 0" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 12, fontWeight: 600 }}>
                    最新更新
                  </div>
                  {["已找到你在招商银行的征信档案","一张建行信用卡已添加至您的征信报告"].map((msg,i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8,
                      marginBottom: 12, padding: 10, borderRadius: 12, background: "rgba(255,255,255,0.08)" }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%",
                        background: `rgba(0,212,200,0.3)`, color: TEAL, display: "flex",
                        alignItems: "center", justifyContent: "center", fontSize: 10, flexShrink: 0 }}>
                        ✓
                      </div>
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>{msg}</span>
                    </div>
                  ))}
                </div>
                <div style={{ position: "absolute", bottom: 32, left: 0, right: 0, textAlign: "center" }}>
                  <div style={{ fontSize: 52, fontWeight: 800, color: "white", lineHeight: 1, fontFamily: FONT }}>797</div>
                  <div style={{ fontSize: 11, color: TEAL }}>你的评分</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: "#0d1520" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 40, marginBottom: 48 }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 28, height: 28, borderRadius: 4, border: "2px solid rgba(255,255,255,0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "rgba(255,255,255,0.8)" }}>智</span>
                </div>
                <span style={{ fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>智贷通</span>
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", lineHeight: 1.9 }}>
                <p>上海市浦东新区</p>
                <p>陆家嘴金融中心</p>
                <p>统一社会信用代码</p>
                <p>91310000XXXXXXXX</p>
                <p>由中国银保监会授权</p>
              </div>
              {/* certification badges */}
              <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                {["SOC 2\nType 2","ISO/IEC\n27001"].map(b => (
                  <div key={b} style={{ width: 52, height: 52, borderRadius: 10,
                    border: `1.5px solid ${TEAL}`, display: "flex", alignItems: "center",
                    justifyContent: "center", textAlign: "center",
                    fontSize: 7, fontWeight: 700, color: TEAL, whiteSpace: "pre-line", lineHeight: 1.4 }}>
                    {b}
                  </div>
                ))}
              </div>
            </div>
            {/* Address */}
            <div>
              <h4 style={{ fontWeight: 700, color: "white", marginBottom: 14, fontSize: 12,
                textTransform: "uppercase", letterSpacing: "0.1em" }}>地址</h4>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", lineHeight: 2 }}>
                <p>中国上海市</p>
                <p>浦东新区陆家嘴</p>
                <p>世纪大道 100 号</p>
              </div>
            </div>
            {/* Discover */}
            <div>
              <h4 style={{ fontWeight: 700, color: "white", marginBottom: 14, fontSize: 12,
                textTransform: "uppercase", letterSpacing: "0.1em" }}>发现</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  { label: "免费注册",    href: "/login" },
                  { label: "登录",        href: "/login" },
                  { label: "贷款评分",    href: "/credit-score" },
                  { label: "信用卡",      href: "/products" },
                  { label: "消费贷款",    href: "/evaluate" },
                  { label: "学习中心",    href: "/learn" },
                  { label: "身份保护",    href: "/protect" },
                ].map(l => (
                  <li key={l.label} style={{ marginBottom: 7 }}>
                    <Link href={l.href} style={{ fontSize: 12, color: "rgba(255,255,255,0.36)",
                      textDecoration: "none" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Social */}
            <div>
              <h4 style={{ fontWeight: 700, color: "white", marginBottom: 14, fontSize: 12,
                textTransform: "uppercase", letterSpacing: "0.1em" }}>社交媒体</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: 20 }}>
                {["微信公众号","微博","抖音","小红书"].map(s => (
                  <li key={s} style={{ marginBottom: 7 }}>
                    <a href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.36)", textDecoration: "none" }}>{s}</a>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[{ icon: "🍎", name: "App Store" }, { icon: "▶", name: "Google Play" }].map(s => (
                  <a key={s.name} href="#" style={{ display: "flex", alignItems: "center", gap: 8,
                    padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.18)",
                    textDecoration: "none" }}>
                    <span style={{ fontSize: 15 }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>{s.name}</div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.32)" }}>下载</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 28 }}>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.26)", lineHeight: 1.7, marginBottom: 16 }}>
              智贷通是独立的信用中介，而非贷款方。如果你通过我们办理产品，我们会收取佣金，但我们从不以此对产品进行排名。
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {["隐私政策","使用条款","反现代奴役声明","监管许可","Cookie 政策"].map(l => (
                <a key={l} href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.32)",
                  textDecoration: "underline" }}>{l}</a>
              ))}
            </div>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.18)", marginTop: 20 }}>
              © 智贷通科技有限公司 版权所有
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
