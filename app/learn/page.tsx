"use client";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK = "#16202e";
const TEAL = "#00d4c8";

const ARTICLES = [
  { category: "基础知识", title: "什么是征信评分？如何影响你的贷款申请", time: "5 分钟阅读", color: "#0ea5e9" },
  { category: "提升技巧", title: "30 天快速提升征信评分的 7 个方法", time: "8 分钟阅读", color: "#10b981" },
  { category: "申请攻略", title: "招行闪电贷完整申请指南：准入条件与技巧", time: "6 分钟阅读", color: "#f59e0b" },
  { category: "避坑指南", title: "为什么连续被拒会让你的评分越来越低？", time: "4 分钟阅读", color: "#ef4444" },
  { category: "产品对比", title: "2025 年主流银行消费贷利率大横评", time: "10 分钟阅读", color: "#8b5cf6" },
  { category: "征信保护", title: "如何识别和处理征信报告中的错误信息", time: "7 分钟阅读", color: "#00d4c8" },
];

export default function LearnPage() {
  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      <section style={{ background: `linear-gradient(135deg,${DARK} 0%,#1a3444 60%,#163040 100%)`, padding: "80px 24px 64px" }}>
        <div className="max-w-4xl mx-auto">
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 16 }}>学习中心</p>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            成为自己的<br/>贷款顾问
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: 540, fontWeight: 500 }}>
            从征信基础知识到银行审批内幕，智贷通学习中心帮你建立扎实的金融认知，让每一次申请都有备而来。
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", backgroundColor: "#111827" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
            {ARTICLES.map(a => (
              <div key={a.title} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "22px 20px", border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4, background: `${a.color}22`, color: a.color }}>{a.category}</span>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{a.time}</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "white", lineHeight: 1.5, marginBottom: 12 }}>{a.title}</div>
                <div style={{ fontSize: 12, color: TEAL, fontWeight: 600 }}>阅读全文 →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Q&A */}
      <section style={{ padding: "64px 24px", backgroundColor: DARK }}>
        <div className="max-w-3xl mx-auto">
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "white", marginBottom: 28, textAlign: "center" }}>常见问题</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { q: "查看智贷通评估报告会影响我的征信记录吗？", a: "不会。智贷通的评估使用软查询（Soft Pull），不会在你的征信报告中留下记录，也不会影响你的征信评分。" },
              { q: "智贷通的通过率预测有多准？", a: "基于我们积累的真实申请案例数据，主流产品的通过率预测准确率超过 88%。模型持续优化，精准度在不断提升。" },
              { q: "我的个人信息安全吗？", a: "所有数据均经过银行级加密传输（TLS 1.3），我们不向任何第三方出售你的个人信息。你可以随时申请删除你的账户数据。" },
            ].map(faq => (
              <div key={faq.q} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: "18px 20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "white", marginBottom: 8 }}>Q: {faq.q}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 24px", textAlign: "center", backgroundColor: "#111827" }}>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "white", marginBottom: 16 }}>学完就上手 — 免费评估你的贷款资质</h2>
        <Link href="/evaluate" style={{ display: "inline-block", padding: "16px 36px", borderRadius: 8, fontWeight: 700, fontSize: 15, background: TEAL, color: DARK, textDecoration: "none" }}>
          立即开始
        </Link>
      </section>
    </div>
  );
}
