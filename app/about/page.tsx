"use client";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK = "#16202e";
const TEAL = "#00d4c8";

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      <section style={{ background: `linear-gradient(135deg,${DARK} 0%,#1a3444 60%,#163040 100%)`, padding: "80px 24px 64px" }}>
        <div className="max-w-4xl mx-auto">
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 16 }}>关于我们</p>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            我们的使命：让每个<br/>人都能平等获得贷款
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: 580, fontWeight: 500 }}>
            智贷通成立于 2023 年，总部位于上海陆家嘴。我们相信，金融信息不应该是少数人的特权。每一个有贷款需求的人，都应该提前知道自己的机会在哪里。
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", backgroundColor: "#111827" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32, marginBottom: 48 }}>
            {[
              { num: "160万+", label: "服务用户" },
              { num: "90+",   label: "合作银行机构" },
              { num: "85%",   label: "申请风险识别率" },
              { num: "4.8★",  label: "App Store 评分" },
            ].map(s => (
              <div key={s.num} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 40, fontWeight: 800, color: "white", fontFamily: FONT }}>{s.num}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 8 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 800, color: "white", marginBottom: 20 }}>我们的故事</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: 16 }}>
            创始团队来自招商银行、蚂蚁集团和微众银行，拥有合计超过 40 年的金融科技从业经验。我们亲眼见证了无数用户因为不了解银行审批逻辑，反复提交贷款申请、屡遭拒绝，最终征信记录越来越糟。
          </p>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: 32 }}>
            智贷通的核心技术是"影子审批系统"——基于真实银行数据训练的预测模型，能够在你正式申请前，精准模拟各家银行的审批决策。我们是信用中介，不是贷款方，我们唯一的利益在于帮你做出更好的决策。
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20 }}>
            {[
              { name: "张伟", role: "联合创始人 & CEO", bg: "#1a3a50" },
              { name: "李晓红", role: "联合创始人 & CTO", bg: "#1a3a50" },
              { name: "陈明亮", role: "首席数据科学家", bg: "#1a3a50" },
            ].map(m => (
              <div key={m.name} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "24px 20px", border: "1px solid rgba(255,255,255,0.08)", textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: m.bg, margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: TEAL, fontWeight: 800 }}>
                  {m.name[0]}
                </div>
                <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 24px", backgroundColor: DARK, textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "white", marginBottom: 16 }}>加入 160 万智贷通用户</h2>
        <Link href="/evaluate" style={{ display: "inline-block", padding: "16px 36px", borderRadius: 8, fontWeight: 700, fontSize: 15, background: TEAL, color: DARK, textDecoration: "none" }}>
          免费开始评估
        </Link>
      </section>
    </div>
  );
}
