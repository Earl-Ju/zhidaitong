import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "智贷通 — 你的贷款评分和报告。免费，永久。",
  description: "精准预判贷款申请成功率，找出每一项失败原因，提供资金支持帮您快速达标。中国 #1 贷款预评估平台。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ backgroundColor: "#16202e", color: "white", fontFamily: "'Manrope','PingFang SC','Microsoft YaHei',sans-serif" }} className="min-h-screen">{children}</body>
    </html>
  );
}
