import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // 静态导出，兼容 Cloudflare Pages
  trailingSlash: true,     // /about → /about/index.html，Cloudflare 路由必需
  images: {
    unoptimized: true,     // 静态导出不支持 Next.js 图片优化服务
  },
};

export default nextConfig;
