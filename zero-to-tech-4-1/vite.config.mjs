import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // React 版只有一个 HTML 入口（index.html 挂载点），
  // 两个页面由 App.jsx 里的状态切换，不再需要旧的 text-lab.html 入口。
  plugins: [react()],
});
