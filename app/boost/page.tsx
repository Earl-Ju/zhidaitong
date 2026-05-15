"use client";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK = "#16202e";
const TEAL = "#00d4c8";

export default function BoostPage() {
  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      <section style={{ background: `linear-gradient(135deg,${DARK} 0%,#163444 60%,#163040 100%)`, padding: "80px 24px 64px" }}>
        <div className="max-w-4xl mx-auto">
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 16 }}>资金支持</p>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            提升评分，<br/>加速达到申请门槛
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: 540, marginBottom: 32, fontWeight: 500 }}>
            暂时不满足条件？智贷通为你提供专属改善方案，帮你在最短时间内达到目标银行的准入标准。
          </p>
          <Link href="/evaluate" style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, background: "white", color: DARK, textDecoration: "none" }}>
            获取我的提升方案
          </Link>
        </div>
      </section>

      <section style={{ padding: "64px 24px", backgroundColor: "#111827" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
            {[
              { title: "30 天速效方案", icon: "⚡", items: ["还清小额贷款余额","降低信用卡使用率至 30% 以下","停止新的征信查询申请"] },
              { title: "90 天稳固提升", icon: "📈", items: ["连续 3 个月按时还款","激活并稳定使用公积金账户","建立工资代发银行关系"] },
              { title: "长期征信优化", icon: "🏆", items: ["多元化贷款组合","建立稳定信用历史","维护征信报告无误信息"] },
            ].map(plan => (
              <div key={plan.title} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "24px 20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{plan.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 14 }}>{plan.title}</div>
                <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                  {plan.items.map(item => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 10, lineHeight: 1.5 }}>
                      <span style={{ color: TEAL, flexShrink: 0, marginTop: 2 }}>✓</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 24px", backgroundColor: DARK, textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "white", marginBottom: 16 }}>获取你的专属提升路径</h2>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", marginBottom: 28 }}>先评估，再制定计划，清晰可见每一步</p>
        <Link href="/evaluate" style={{ display: "inline-block", padding: "16px 36px", borderRadius: 8, fontWeight: 700, fontSize: 15, background: TEAL, color: DARK, textDecoration: "none" }}>
          开始免费评估
        </Link>
      </section>
    </div>
  );
}
