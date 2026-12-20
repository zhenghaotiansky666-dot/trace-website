/**
 * TRACE 刻迹 · 官网外链与入口集中配置文件
 * ---------------------------------------------------------
 * 上线或路演前，只需修改下方两个链接即可让全站所有入口一键生效：
 * - studioUrl : 队友部署的 3D Studio / 算法实时体验页面地址
 * - giteeUrl  : BayHack 2026 Gitee 公开作品仓库地址
 *
 * 若暂留为空字符串 ""，点击按钮时会弹出优雅的引导面板，避免死链或 404。
 */
window.TRACE_CONFIG = {
  // 例: "https://your-3d-studio-demo.example.com"
  studioUrl: "https://gitee.com/Belle1Yip/bay-hack-trace",

  // 例: "https://gitee.com/your-team/trace-keji-bayhack2026"
  giteeUrl: "https://gitee.com/Belle1Yip/bay-hack-trace",

  // 入口按钮文案（可按需微调）
  studioCtaLabel: "进入 3D 算法实验室",
  projectBadge: "BayHack 2026 · 硬件赛道 · 健康医疗主题"
};
