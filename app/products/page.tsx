"use client";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK = "#16202e";
const TEAL = "#00d4c8";

const PRODUCTS = [
  { name: "招行闪电贷",  bank: "招商银行",  rate: "3.6%起",  amount: "最高 30 万",  passRate: 78, tag: "推荐" },
  { name: "工行融e借",   bank: "中国工商银行", rate: "3.9%起", amount: "最高 20 万", passRate: 52, tag: "" },
  { name: "建行快贷",    bank: "中国建设银行", rate: "4.2%起", amount: "最高 30 万", passRate: 65, tag: "" },
  { name: "平安新一贷",  bank: "平安银行",  rate: "5.4%起",  amount: "最高 50 万",  passRate: 41, tag: "无需抵押" },
  { name: "浦发浦惠贷",  bank: "浦发银行",  rate: "4.8%起",  amount: "最高 20 万",  passRate: 58, tag: "" },
  { name: "中信惠民贷",  bank: "中信银行",  rate: "4.5%起",  amount: "最高 30 万",  passRate: 49, tag: "" },
];

export default function ProductsPage() {
  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      <section style={{ background: `linear-gradient(135deg,${DARK} 0%,#163444 60%,#163040 100%)`, padding: "80px 24px 64px" }}>
        <div className="max-w-4xl mx-auto">
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 16 }}>信用产品</p>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            找到最适合你<br/>的贷款产品
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: 540, marginBottom: 32, fontWeight: 500 }}>
            基于你的资质，智贷通为你匹配通过率最高的产品，让你申请前就知道胜算。
          </p>
          <Link href="/evaluate" style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, background: "white", color: DARK, textDecoration: "none" }}>
            查看我的匹配产品
          </Link>
        </div>
      </section>

      <section style={{ padding: "64px 24px", backgroundColor: "#111827" }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "white", marginBottom: 8 }}>热门贷款产品</h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>通过率基于样本用户数据估算，仅供参考</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PRODUCTS.map(p => (
              <div key={p.name} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: "18px 20px", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                {/* Bank icon */}
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.7)", flexShrink: 0 }}>
                  {p.bank.slice(0,2)}
                </div>
                <div style={{ flex: 1, minWidth: 140 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{p.name}</span>
                    {p.tag && <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 4, background: "rgba(0,212,200,0.15)", color: TEAL }}>{p.tag}</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{p.bank}</div>
                </div>
                <div style={{ textAlign: "center", minWidth: 72 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: TEAL }}>{p.rate}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>年化利率</div>
                </div>
                <div style={{ textAlign: "center", minWidth: 80 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "white" }}>{p.amount}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>可申请额度</div>
                </div>
                <div style={{ textAlign: "center", minWidth: 72 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: p.passRate >= 70 ? "#10b981" : p.passRate >= 50 ? "#f59e0b" : "#ef4444" }}>{p.passRate}%</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>通过率</div>
                </div>
                <Link href="/evaluate" style={{ padding: "9px 18px", borderRadius: 8, fontSize: 12, fontWeight: 700, background: "white", color: DARK, textDecoration: "none", flexShrink: 0 }}>
                  立即评估
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 24px", backgroundColor: DARK, textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "white", marginBottom: 16 }}>一次填写，同时评估 10 家银行</h2>
        <Link href="/evaluate" style={{ display: "inline-block", padding: "16px 36px", borderRadius: 8, fontWeight: 700, fontSize: 15, background: TEAL, color: DARK, textDecoration: "none" }}>
          开始免费评估
        </Link>
      </section>
    </div>
  );
}
