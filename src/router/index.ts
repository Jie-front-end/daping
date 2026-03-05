import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/Home",
    },
    // 浅色主题页面 — 使用 NavLayout 包裹
    {
      path: "/",
      component: () => import("@/views/NavLayout"),
      children: [
        {
          path: "/Home",
          name: "Home",
          component: () => import("@/views/Home"),
        },
        {
          path: "/CarbonFinanceProducts",
          name: "CarbonFinanceProducts",
          component: () => import("@/views/CarbonFinanceProducts"),
        },
        {
          path: "/PolicyAndMarket",
          name: "PolicyAndMarket",
          component: () => import("@/views/PolicyAndMarket"),
        },
        {
          path: "/RiskAndCompliance",
          name: "RiskAndCompliance",
          component: () => import("@/views/RiskAndCompliance"),
        },
        {
          path: "/CarbonFinanceProjects",
          name: "CarbonFinanceProjects",
          component: () => import("@/views/CarbonFinanceProjects"),
        },
        {
          path: "/AIInteraction",
          name: "AIInteraction",
          component: () => import("@/views/AIInteraction"),
        },
      ],
    },
    // 暗黑主题页面 — 保留原有 Skeleton 布局
    {
      path: "/CarbonDataOverview",
      name: "CarbonDataOverview",
      component: () => import("@/views/VillageLevel"),
    },
    {
      path: "/CarbonFinanceData",
      name: "CarbonFinanceData",
      component: () => import("@/views/CarbonFinanceData"),
    },
    {
      path: "/VideoMonitor",
      name: "VideoMonitor",
      component: () => import("@/views/VideoMonitor"),
    },
    // 兜底：未匹配路由全部重定向首页
    {
      path: "/:pathMatch(.*)*",
      redirect: "/Home",
    },
  ],
});

export default router;
