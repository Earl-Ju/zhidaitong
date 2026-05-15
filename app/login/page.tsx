"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login"|"register">("login");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      let res, data;
      if (mode === "register") {
        res = await fetch(`${API}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, password, name }),
        });
      } else {
        const form = new FormData();
        form.append("username", phone);
        form.append("password", password);
        res = await fetch(`${API}/api/auth/login`, { method: "POST", body: form });
      }
      data = await res.json();
      if (!res.ok) throw new Error(data.detail || "操作失败");
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("userName", data.name || phone);
      router.push("/evaluate");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#1C2B4A" }}>
      {/* Left brand panel — hidden on mobile */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12" style={{ backgroundColor: "#111E33" }}>
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "#00D4C8" }}>
              <span className="text-[#1C2B4A] font-black text-lg">智</span>
            </div>
            <span className="font-black text-white text-xl">智贷通</span>
          </div>
          <h2 className="text-4xl font-black text-white leading-tight mb-6">
            贷款申请前，<br/>
            <span style={{ color: "#00D4C8" }}>先知道结果</span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            精准预判申请成功率，找出每一项失败原因，提供资金支持帮您快速达标。
          </p>
        </div>
        {/* Testimonial / stat */}
        <div className="rounded-2xl p-5" style={{ backgroundColor: "rgba(0,212,200,0.08)", border: "1px solid rgba(0,212,200,0.15)" }}>
          <p className="text-white/80 text-sm leading-relaxed mb-3">
            "通过智贷通发现征信查询超标，按建议等待3个月后一次性通过了！"
          </p>
          <p className="text-white/40 text-xs">— 用户 张先生，成都</p>
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "#00D4C8" }}>
              <span className="text-[#1C2B4A] text-sm font-black">智</span>
            </div>
            <span className="font-black text-white text-lg">智贷通</span>
          </div>

          <div className="rounded-3xl p-8" style={{ backgroundColor: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <h1 className="text-2xl font-black text-white mb-1">
              {mode === "login" ? "欢迎回来" : "创建账号"}
            </h1>
            <p className="text-white/40 text-sm mb-6">
              {mode === "login" ? "登录后查看完整报告" : "免费注册，开始评估"}
            </p>

            <form onSubmit={submit} className="space-y-3">
              {mode === "register" && (
                <input
                  className="w-full rounded-2xl px-4 py-3 text-sm font-semibold focus:outline-none transition-all"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.1)", color: "white" }}
                  placeholder="您的姓名（选填）"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  onFocus={e => (e.target.style.borderColor = "#00D4C8")}
                  onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              )}
              <input
                className="w-full rounded-2xl px-4 py-3 text-sm font-semibold focus:outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.1)", color: "white" }}
                placeholder="手机号"
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                required
                onFocus={e => (e.target.style.borderColor = "#00D4C8")}
                onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
              <input
                className="w-full rounded-2xl px-4 py-3 text-sm font-semibold focus:outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.1)", color: "white" }}
                placeholder="密码"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                onFocus={e => (e.target.style.borderColor = "#00D4C8")}
                onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
              {error && (
                <div className="rounded-xl px-4 py-2.5 text-sm font-semibold" style={{ backgroundColor: "rgba(220,38,38,0.15)", color: "#FCA5A5" }}>
                  {error}
                </div>
              )}
              <button type="submit" disabled={loading}
                className="w-full py-3.5 rounded-2xl font-black text-base transition-all disabled:opacity-60"
                style={{ backgroundColor: "#00D4C8", color: "#1C2B4A" }}>
                {loading ? "处理中..." : mode === "login" ? "登录" : "注册"}
              </button>
            </form>

            <p className="text-center text-sm mt-5" style={{ color: "rgba(255,255,255,0.4)" }}>
              {mode === "login" ? "还没有账号？" : "已有账号？"}
              <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
                className="font-black ml-1" style={{ color: "#00D4C8" }}>
                {mode === "login" ? "免费注册" : "去登录"}
              </button>
            </p>
          </div>

          <p className="text-center mt-5">
            <Link href="/evaluate" className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.3)" }}>
              不登录，先体验评估 →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
