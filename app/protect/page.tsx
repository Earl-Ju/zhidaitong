"use client";
import Link from "next/link";
import { SiteNav } from "../page";

const FONT = "'Manrope','PingFang SC','Microsoft YaHei',sans-serif";
const DARK = "#16202e";
const TEAL = "#00d4c8";

export default function ProtectPage() {
  return (
    <div style={{ backgroundColor: DARK, fontFamily: FONT, minHeight: "100vh" }}>
      <SiteNav />

      <section style={{ background: `linear-gradient(135deg,#162840 0%,#1d3656 60%,#162840 100%)`, padding: "80px 24px 64px" }}>
        <div className="max-w-4xl mx-auto">
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 16 }}>身份保护</p>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            知道你的身份<br/>是安全的
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: 540, marginBottom: 32, fontWeight: 500 }}>
            注册智贷通即可自动获得全方位身份保护。我们监控你的征信异动，并扫描暗网中可能泄露的密码。
          </p>
          <Link href="/login" style={{ display: "inline-block", padding: "14px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, background: "white", color: DARK, textDecoration: "none" }}>
            免费注册，开启保护
          </Link>
        </div>
      </section>

      <section style={{ padding: "64px 24px", backgroundColor: "#0e1a28" }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "white", marginBottom: 32, textAlign: "center" }}>全方位四层保护</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20 }}>
            {[
              { icon: "📋", title: "征信报告监控", desc: "有人用你的信息查征信？立刻收到提醒，防止身份被冒用申请贷款。", free: true },
              { icon: "🌐", title: "暗网密码扫描", desc: "扫描你的手机号和邮箱在暗网中的泄露密码，第一时间通知你修改。", free: true },
              { icon: "🛡️", title: "身份盗用保险", desc: "如遭身份盗用造成损失，Plus 用户可申请最高 ¥10 万赔付保障。", free: false },
              { icon: "📞", title: "24/7 专家热线", desc: "全天候专业顾问，身份问题随时解答，Plus 用户专属快速通道。", free: false },
            ].map(item => (
              <div key={item.title} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "24px 20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{item.title}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 4, background: item.free ? "rgba(0,212,200,0.15)" : "rgba(255,255,255,0.1)", color: item.free ? TEAL : "rgba(255,255,255,0.5)" }}>
                    {item.free ? "免费" : "Plus"}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 24px", backgroundColor: DARK, textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "white", marginBottom: 16 }}>注册即可激活免费保护</h2>
        <Link href="/login" style={{ display: "inline-block", padding: "16px 36px", borderRadius: 8, fontWeight: 700, fontSize: 15, background: TEAL, color: DARK, textDecoration: "none" }}>
          免费注册
        </Link>
      </section>
    </div>
  );
}
