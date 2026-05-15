"use client";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK = "#16202e";
const TEAL = "#00d4c8";

export default function CreditHealthPage() {
  const FACTORS = [
    { label: "征信查询次数", score: 72, color: "#f59e0b", desc: "近 6 个月查询次数影响较大，建议控制在 3 次以内" },
    { label: "还款历史",     score: 91, color: "#10b981", desc: "无逾期记录，状态良好" },
    { label: "负债比率",     score: 65, color: "#f59e0b", desc: "信用卡使用率偏高，建议降至 30% 以下" },
    { label: "信用历史长度", score: 84, color: "#10b981", desc: "信用记录 4 年，较为稳定" },
    { label: "贷款组合",     score: 55, color: "#ef4444", desc: "贷款种类单一，可适当增加多样性" },
  ];

  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      <section style={{ background: `linear-gradient(135deg,${DARK} 0%,#163444 60%,#163040 100%)`, padding: "80px 24px 64px" }}>
        <div className="max-w-4xl mx-auto">
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 16 }}>信用健康</p>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            了解影响你评分<br/>的每一个因素
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: 540, marginBottom: 32, fontWeight: 500 }}>
            信用健康不只是一个数字。了解你的评分是如何构成的，找到最快的改善路径。
          </p>
          <Link href="/evaluate" style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, background: "white", color: DARK, textDecoration: "none" }}>
            激活信用健康功能
          </Link>
        </div>
      </section>

      {/* Score factors */}
      <section style={{ padding: "64px 24px", backgroundColor: "#111827" }}>
        <div className="max-w-3xl mx-auto">
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "white", marginBottom: 32, textAlign: "center" }}>影响你评分的 5 大因素</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {FACTORS.map(f => (
              <div key={f.label} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: "18px 20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{f.label}</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: f.color }}>{f.score}</span>
                </div>
                <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 9, marginBottom: 8 }}>
                  <div style={{ height: 6, width: `${f.score}%`, background: f.color, borderRadius: 9, transition: "width 0.8s ease" }} />
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px", backgroundColor: DARK, textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, color: "white", marginBottom: 16 }}>查看你的完整征信健康报告</h2>
        <Link href="/evaluate" style={{ display: "inline-block", padding: "16px 36px", borderRadius: 8, fontWeight: 700, fontSize: 15, background: TEAL, color: DARK, textDecoration: "none" }}>
          免费开始评估
        </Link>
      </section>
    </div>
  );
}
