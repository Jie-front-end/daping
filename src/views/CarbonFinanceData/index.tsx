import { defineComponent, onMounted, onBeforeUnmount, ref } from 'vue';
import Skeleton from '@/components/Skeleton';
import Card from '@/components/Card';
import CenterMap from './CenterMap';
import {
  greenLoanRingsFn,
  interestRateFn,
  ccerMarketFn,
  silverSiliconFn,
  metalIndexFn,
  exchangeRateFn,
} from './chart';

import './style.less';

// CCER 授信规模数据（HTML 卡片展示）
const CREDIT_DATA = [
  {
    name: 'CCER 质押贷款',
    shortName: 'CCER',
    value: 200,
    unit: '亿元',
    suffix: '+',
    note: '截至 2025 年 12 月 31 日',
    color: '#1acaf0',
    glowColor: 'rgba(26,202,240,0.35)',
    ratio: 8,    // 占比（用于弧形进度，三者合计 2512 亿）
    icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 15v-4H7l5-8v4h4l-5 8z',
  },
  {
    name: '绿证质押贷款',
    shortName: '绿证',
    value: 1212,
    unit: '亿元',
    suffix: '',
    note: '截至 2025 年 7 月末',
    color: '#00FF96',
    glowColor: 'rgba(0,255,150,0.35)',
    ratio: 48,
    icon: 'M12 3C7 3 3 7.58 3 12c0 4.42 4 9 9 9s9-4.58 9-9c0-4.42-4-9-9-9zm0 16c-3.87 0-7-3.57-7-7 0-3.43 3.13-7 7-7s7 3.57 7 7c0 3.43-3.13 7-7 7zm-1-11v2H7v2h4v2l3-3-3-3z',
  },
  {
    name: '碳配额质押贷款',
    shortName: '碳配额',
    value: 1100,
    unit: '亿元',
    suffix: '+',
    note: '截至 2025 年 7 月 19 日',
    color: '#FFE16A',
    glowColor: 'rgba(255,225,106,0.35)',
    ratio: 44,
    icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5zm0-5l10 5 10-5',
  },
];

// 弧形进度 SVG（半圆）
const ArcProgress = ({ ratio, color }: { ratio: number; color: string }) => {
  const R = 52;
  const cx = 60, cy = 62;
  const full = Math.PI * R;          // 半圆周长
  const dash = (ratio / 100) * full;
  return (
    <svg viewBox="0 0 120 70" class="credit-arc-svg">
      {/* 轨道 */}
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`}
        fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="8" stroke-linecap="round" />
      {/* 进度 */}
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`}
        fill="none" stroke={color} stroke-width="8" stroke-linecap="round"
        stroke-dasharray={`${dash} ${full}`}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
      {/* 起始点圆 */}
      <circle cx={cx - R} cy={cy} r="4" fill={color} opacity="0.7" />
      {/* 结束点圆 */}
      <circle
        cx={cx + R * Math.cos(Math.PI - (ratio / 100) * Math.PI)}
        cy={cy - R * Math.sin((ratio / 100) * Math.PI)}
        r="5" fill={color}
        style={{ filter: `drop-shadow(0 0 8px ${color})` }}
      />
    </svg>
  );
};

export default defineComponent(() => {
  const isFullscreen = ref(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const onFullscreenChange = () => {
    isFullscreen.value = !!document.fullscreenElement;
  };

  onMounted(() => {
    greenLoanRingsFn();
    interestRateFn();
    ccerMarketFn();
    silverSiliconFn();
    metalIndexFn();
    exchangeRateFn();
    document.addEventListener('fullscreenchange', onFullscreenChange);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('fullscreenchange', onFullscreenChange);
  });

  return () => (
    <Skeleton title="智慧碳金融全景看板" mapType="bg2">
      {/* 全屏按钮 */}
      <button class="cfb-fullscreen-btn" onClick={toggleFullscreen} title={isFullscreen.value ? '退出全屏' : '全屏展示'}>
        {isFullscreen.value ? '⊠' : '⛶'}
      </button>

      <div class="cf-board">

        {/* ── 左列 ── */}
        <div class="cf-left">

          {/* 绿色贷款：3D柱+折线组合 */}
          <Card title="国家绿色贷款发放金额" class="cf-card">
            <div class="chart-green-loan" style="width:100%;height:100%;" />
          </Card>

          {/* CCER 授信规模：高级弧形卡片 */}
          <Card title="CCER、绿证、碳配额质押贷款授信规模" class="cf-card">
            <div class="credit-panel">
              {CREDIT_DATA.map((item, i) => (
                <div class="credit-item" key={i} style={{ '--glow': item.glowColor } as any}>
                  <div class="credit-arc-wrap">
                    <ArcProgress ratio={item.ratio} color={item.color} />
                    <div class="credit-arc-center">
                      <span class="credit-shortname" style={{ color: item.color }}>{item.shortName}</span>
                    </div>
                  </div>
                  <div class="credit-body">
                    <div class="credit-name">{item.name}</div>
                    <div class="credit-amount">
                      <span class="credit-num" style={{ color: item.color }}>{item.value.toLocaleString()}</span>
                      <span class="credit-unit">{item.unit}{item.suffix}</span>
                    </div>
                    <div class="credit-bar-wrap">
                      <div class="credit-bar-track">
                        <div class="credit-bar-fill" style={{ width: `${item.ratio}%`, background: item.color, boxShadow: `0 0 8px ${item.color}` }} />
                      </div>
                      <span class="credit-pct" style={{ color: item.color }}>{item.ratio}%</span>
                    </div>
                    <div class="credit-note">{item.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 利率趋势 */}
          <Card title="质押贷款利率趋势" class="cf-card">
            <div class="chart-interest-rate" style="width:100%;height:100%;" />
          </Card>

        </div>

        {/* ── 中间 ── */}
        <div class="cf-center">
          <div class="cf-solar-wrap">
            <div class="cf-map-title">智慧碳金融全景看板</div>
            <CenterMap />
          </div>
          <Card title="CCER 市场行情（2025年度）" class="cf-card-ccer">
            <div class="chart-ccer-market" style="width:100%;height:100%;" />
          </Card>
        </div>

        {/* ── 右列 ── */}
        <div class="cf-right">
          <Card title="全球银价、多晶硅价格走势" class="cf-card">
            <div class="chart-silver-silicon" style="width:100%;height:100%;" />
          </Card>
          <Card title="有色金属商品指数" class="cf-card">
            <div class="chart-metal-index" style="width:100%;height:100%;" />
          </Card>
          <Card title="汇率走势" class="cf-card">
            <div class="chart-exchange-rate" style="width:100%;height:100%;" />
          </Card>
        </div>

      </div>
    </Skeleton>
  );
});
