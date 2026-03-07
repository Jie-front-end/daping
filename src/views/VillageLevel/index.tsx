import { defineComponent, onMounted, onBeforeUnmount, ref } from 'vue';
import Skeleton from '@/components/Skeleton';
import Card from '@/components/Card';
import Map from './Map';
import { tanhPaiFn, ccerHuanFn, gxFdlFn, ccerScFn, tanJpFn } from './chart';
import './style.less';

const NEWS_LIST = [
  '【重磅】广西2025年光伏装机容量突破3000万千瓦，新能源装机占比达42%，位居全国前列',
  '【市场】百色市水光互补项目成功并网，年发电量达50亿千瓦时，碳减排效益显著',
  '【政策】广西发布碳减排专项行动方案，明确2030年前碳达峰路径',
  '【数据】CCER市场2025年成交量884.41万吨，较上年大幅增长，成交均价70.76元/吨',
  '【动态】柳州市工业园区完成绿色低碳改造，碳排放强度同比下降15%',
  '【前沿】来宾市新能源储能基地一期投产，储能容量200MW，有效支撑光伏消纳',
];

const METRICS = [
  { iconCls: 'bi-icon-1', label: '光伏客户（户）',   value: '3,842',  color: '#1acaf0' },
  { iconCls: 'bi-icon-2', label: '低压分布式（户）', value: '2,156',  color: '#1acaf0' },
  { iconCls: 'bi-icon-3', label: '覆盖台区（个）',   value: '486',    color: '#1acaf0' },
  { iconCls: 'bi-icon-4', label: '报装容量（kVA）',  value: '28,760', color: '#1acaf0' },
];

const VOLTAGE_DATA = [
  { kv: '220kV 客户', value: '23',    color: '#218FF7' },
  { kv: '110kV 客户', value: '46',    color: '#00FF96' },
  { kv: '35kV 客户',  value: '193',   color: '#FFE16A' },
  { kv: '10kV 客户',  value: '1,415', color: '#e85353' },
];

const TANH_STATS = [
  { label: '总碳排放量',    value: '10,305.41 万吨',   color: '#1acaf0' },
  { label: '较去年同期 ▼', value: '- 342.8 万吨',      color: '#00FF96' },
  { label: '月均碳排放量',  value: '1,717.57 万吨/月', color: '#1acaf0' },
];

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
    tanhPaiFn();
    ccerHuanFn();
    gxFdlFn();
    ccerScFn();
    tanJpFn();
    document.addEventListener('fullscreenchange', onFullscreenChange);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('fullscreenchange', onFullscreenChange);
  });

  return () => (
    <Skeleton title="光伏碳电全景看板" mapType="bg2">
      {/* 全屏按钮 */}
      <button class="cb-fullscreen-btn" onClick={toggleFullscreen} title={isFullscreen.value ? '退出全屏' : '全屏展示'}>
        {isFullscreen.value ? '⊠' : '⛶'}
      </button>

      <div class="carbon-board">

        {/* 左列 */}
        <div class="cb-left">

          <Card title="光伏新闻" class="cb-card-news">
            <div class="news-ticker-wrap">
              <div class="news-scroll">
                {[...NEWS_LIST, ...NEWS_LIST].map((item, i) => (
                  <div class="news-row" key={i}>
                    <span class="news-dot">◆</span>
                    <span class="news-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="基本情况" class="cb-card-basic">
            <div class="basic-info">
              <div class="bi-grid">
                {METRICS.map((m, i) => (
                  <div class="bi-metric" key={i}>
                    <div class={`${m.iconCls} bi-icon`} />
                    <div class="bi-text">
                      <div class="bi-label">{m.label}</div>
                      <div class="bi-num" style={{ color: m.color }}>{m.value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div class="voltage-row">
                {VOLTAGE_DATA.map((v, i) => (
                  <div class="vi" key={i}>
                    <div class="vi-num-line">
                      <span class="vi-num" style={{ color: v.color }}>{v.value}</span>
                      <span class="vi-unit">户</span>
                    </div>
                    <span class="vi-kv">{v.kv}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="广西集中式光伏电价走势（2021-2025）" class="cb-card-flex">
            <div class="chart-gx-fdl" style="width:100%;height:100%;" />
          </Card>

        </div>

        {/* 中间：地图 + CCER */}
        <div class="cb-center">
          <div class="cb-map-wrap">
            <div class="cb-map-title">光伏碳电全景看板</div>
            <Map />
          </div>
          <Card title="CCER 市场行情（2025年度）" class="cb-card-ccer">
            <div class="chart-ccer-sc" style="width:100%;height:100%;" />
          </Card>
        </div>

        {/* 右列 */}
        <div class="cb-right">

          <Card title="年度碳排放（2025年7-12月）" class="cb-card-flex">
            <div class="tanh-wrap">
              <div class="tanh-stats">
                {TANH_STATS.map((s, i) => (
                  <div class="ts-item" key={i}>
                    <div class="ts-label">{s.label}</div>
                    <div class="ts-val" style={{ color: s.color }}>{s.value}</div>
                  </div>
                ))}
              </div>
              <div class="chart-tanh-pai" />
            </div>
          </Card>

          <Card title="碳足迹" class="cb-card-flex">
            <div class="chart-ccer-huan" style="width:100%;height:100%;" />
          </Card>

          <Card title="碳减排量（2025年7-12月）" class="cb-card-flex">
            <div class="chart-tan-jp" style="width:100%;height:100%;" />
          </Card>

        </div>

      </div>
    </Skeleton>
  );
});
