import { defineComponent, ref } from 'vue';
import { RouterView, useRouter, useRoute } from 'vue-router';

import './style.less';

const NAV_ITEMS = [
  { title: '首页', name: 'Home' },
  { title: '碳数据总览', name: 'CarbonDataOverview' },
  { title: '碳金融数据总览', name: 'CarbonFinanceData' },
  { title: '碳金融产品', name: 'CarbonFinanceProducts' },
  { title: '政策与行情', name: 'PolicyAndMarket' },
  { title: '风险与合规管理', name: 'RiskAndCompliance' },
  { title: '碳金融示范项目', name: 'CarbonFinanceProjects' },
  { title: '智能交互', name: 'AIInteraction' },
];

export default defineComponent(() => {
  const router = useRouter();
  const route = useRoute();
  const menuOpen = ref(false);

  const handleNav = (name: string) => {
    router.push({ name });
    menuOpen.value = false;
  };

  return () => {
    const currentName = route.name as string;

    return (
      <div class="nav-layout">
        <header class="platform-nav">
          <div class="nav-brand">
            <span class="nav-brand-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="none" stroke="#a7f3d0" stroke-width="1.5"/>
                <circle cx="14" cy="14" r="4" fill="#10b981"/>
                <line x1="14" y1="2" x2="14" y2="7" stroke="#10b981" stroke-width="1.5"/>
                <line x1="14" y1="21" x2="14" y2="26" stroke="#10b981" stroke-width="1.5"/>
                <line x1="2" y1="8" x2="6.5" y2="10.5" stroke="#10b981" stroke-width="1.5"/>
                <line x1="21.5" y1="17.5" x2="26" y2="20" stroke="#10b981" stroke-width="1.5"/>
                <line x1="2" y1="20" x2="6.5" y2="17.5" stroke="#10b981" stroke-width="1.5"/>
                <line x1="21.5" y1="10.5" x2="26" y2="8" stroke="#10b981" stroke-width="1.5"/>
              </svg>
            </span>
            <span class="nav-brand-name">智慧光伏金融服务一体化平台</span>
          </div>

          {/* 桌面端导航 */}
          <nav class="nav-tabs">
            {NAV_ITEMS.map(item => (
              <div
                key={item.name}
                class={`nav-tab ${currentName === item.name ? 'nav-tab--active' : ''}`}
                onClick={() => handleNav(item.name)}
              >
                {item.title}
              </div>
            ))}
          </nav>

          {/* 移动端汉堡按钮 */}
          <button
            class={`nav-hamburger ${menuOpen.value ? 'is-open' : ''}`}
            onClick={() => { menuOpen.value = !menuOpen.value; }}
          >
            <span /><span /><span />
          </button>
        </header>

        {/* 移动端抽屉菜单 */}
        {menuOpen.value && (
          <div class="nav-drawer-mask" onClick={() => { menuOpen.value = false; }}>
            <nav class="nav-drawer" onClick={(e) => e.stopPropagation()}>
              {NAV_ITEMS.map(item => (
                <div
                  key={item.name}
                  class={`drawer-item ${currentName === item.name ? 'drawer-item--active' : ''}`}
                  onClick={() => handleNav(item.name)}
                >
                  {item.title}
                </div>
              ))}
            </nav>
          </div>
        )}

        <main class="nav-content">
          <RouterView />
        </main>
      </div>
    );
  };
});
