import { defineComponent, ref, onBeforeMount } from 'vue';
import { useRouter, useRoute } from 'vue-router'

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

interface Props {
  title: string,
  locate: string,
  temperature: string,
  isBack: boolean
}

export default defineComponent({
  props: {
    title: { type: String, default: '' },
    locate: { type: String, default: '' },
    temperature: { type: String, default: '10℃' },
    isBack: { type: Boolean, default: false }
  },
  setup(props: Props) {
    const router = useRouter();
    const route = useRoute();
    const activeMenu = ref('');

    onBeforeMount(() => {
      activeMenu.value = route.name as string;
    });

    return () => (
      <div class="top-bar">
        <div class="tb-title">
          <span>智慧光伏金融服务一体化平台</span>
        </div>
        <div class="tb-nav">
          {NAV_ITEMS.map(item => (
            <div
              key={item.name}
              onClick={() => {
                activeMenu.value = item.name;
                router.push({ name: item.name });
              }}
              class={`menu-item ${activeMenu.value === item.name ? 'menu-item_active' : ''}`}
            >
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
});
