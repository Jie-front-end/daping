import { defineComponent, onMounted, onBeforeUnmount, ref } from 'vue';
import Skeleton from '@/components/Skeleton';
import Card from '@/components/Card';
import video1 from '@/assets/vedio/1.mp4';
import video2 from '@/assets/vedio/2.mp4';
import { weekPowerFn, gridRatioPieFn } from './chart';
import './style.less';

// 顶部关键指标
const KEY_METRICS = [
  { label: '实时发电功率',    value: '310',   unit: 'MW',       icon: '⚡' },
  { label: '当日累计发电量',  value: '960',   unit: 'MWh',      icon: '📊' },
  { label: '系统效率（PR）',  value: '82.3',  unit: '%',        icon: '⚙️' },
  { label: '等效利用小时数',  value: '2.49',  unit: 'h',        icon: '🕐' },
  { label: '当前天气状态',    value: '晴',    unit: '28°C',     icon: '☀️' },
];

// 气象数据
const WEATHER_DATA = [
  { label: '日累计辐射量',      value: '6.5',  unit: 'kWh/m²', icon: '☀️', color: '#FBBF24' },
  { label: '组件背板温度',       value: '45',   unit: '°C',     icon: '🌡️', color: '#ef4444' },
  { label: '过去24小时降雨量',   value: '0',    unit: 'mm',     icon: '🌧️', color: '#1acaf0' },
  { label: '灰尘浓度透光率',     value: '98',   unit: '%',      icon: '💎', color: '#10B981' },
];

// 逆变器状态
const INVERTER_STATS = [
  { label: '总数',  value: '100', unit: '台', color: '#c0dcf0' },
  { label: '正常',  value: '98',  unit: '台', color: '#10B981' },
  { label: '故障',  value: '2',   unit: '台', color: '#ef4444' },
];

// 实时报警列表
const ALARM_LIST = [
  { time: '14:50', level: 'warn',    msg: '辐射计#03 水平总辐射数据跳变（与前一分钟偏差>200W/m²，未处理）' },
  { time: '14:42', level: 'warn',    msg: '电网侧电压越限（10.5kV，额定10kV，已通知调度）' },
  { time: '14:35', level: 'warn',    msg: '组件#A区-12 背板温度超限（62°C，报警阈值55°C，已派单检查）' },
  { time: '14:23', level: 'error',   msg: '逆变器#23 通讯丢失' },
  { time: '14:15', level: 'error',   msg: '逆变器#57 直流过压' },
  { time: '13:50', level: 'ok',      msg: '环境监测仪风速传感器异常（已恢复）' },
  { time: '12:30', level: 'warn',    msg: '汇流箱#12 支路电流偏低（已派单）' },
  { time: '10:05', level: 'ok',      msg: '清洗机器人任务完成' },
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
    weekPowerFn();
    gridRatioPieFn();
    document.addEventListener('fullscreenchange', onFullscreenChange);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('fullscreenchange', onFullscreenChange);
  });

  return () => (
    <Skeleton title="广西AF光伏能源数智风控大屏" mapType="bg2" hideTopBar>
      <button class="vm-fullscreen-btn" onClick={toggleFullscreen} title={isFullscreen.value ? '退出全屏' : '全屏展示'}>
        {isFullscreen.value ? '⊠' : '⛶'}
      </button>

      <div class="vm-board">

        {/* ── 顶部：小标题 + 关键指标概览区 ── */}
        <div class="vm-top-title">广西AF光伏能源数智风控大屏</div>
        <Card title="关键指标概览区" class="vm-card-top">
          <div class="vm-top-metrics">
            {KEY_METRICS.map((m, i) => (
              <div class="vm-top-metric" key={i}>
                <div class="vm-top-metric-icon">{m.icon}</div>
                <div class="vm-top-metric-info">
                  <div class="vm-top-metric-label">{m.label}</div>
                  <div class="vm-top-metric-val">
                    {m.value}
                    <span class="vm-top-metric-unit">{m.unit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* ── 主体三列 ── */}
        <div class="vm-body">

          {/* 左列 */}
          <div class="vm-left">
            <Card title="气象监测区" class="vm-card-weather">
              <div class="vm-weather-grid">
                {WEATHER_DATA.map((w, i) => (
                  <div class="vm-weather-item" key={i}>
                    <div class="vm-weather-icon" style={{ borderColor: `${w.color}55` }}>{w.icon}</div>
                    <div class="vm-weather-text">
                      <div class="vm-weather-label">{w.label}</div>
                      <div class="vm-weather-val" style={{ color: w.color }}>
                        {w.value}
                        <span class="vm-weather-unit">{w.unit}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="并网点比例" class="vm-card-pie">
              <div class="vm-pie-wrap">
                <div class="chart-grid-ratio" style="width:100%;height:100%;" />
              </div>
            </Card>
          </div>

          {/* 中列 */}
          <div class="vm-center">
            <div class="vm-video-section">
              <div class="vm-video-header">
                <span class="vm-video-tag">1号并网点</span>
                <span class="vm-video-title">监控视频</span>
                <span class="vm-video-tag">2号并网点</span>
              </div>
              <div class="vm-videos">
                <div class="vm-video-block">
                  <video class="vm-video" src={video1} autoplay muted loop playsinline />
                  <div class="vm-video-badge">1#</div>
                </div>
                <div class="vm-video-block">
                  <video class="vm-video" src={video2} autoplay muted loop playsinline />
                  <div class="vm-video-badge">2#</div>
                </div>
              </div>
            </div>

            <Card title="近7天发电量（GWh）" class="vm-card-power">
              <div class="chart-week-power" style="width:100%;height:100%;" />
            </Card>
          </div>

          {/* 右列 */}
          <div class="vm-right">
            <Card title="设备运营监测区" class="vm-card-device">
              <div class="vm-device-section">
                <div class="vm-device-title">逆变器状态</div>
                <div class="vm-inverter-stats">
                  {INVERTER_STATS.map((s, i) => (
                    <div class="vm-inv-item" key={i}>
                      <div class="vm-inv-val" style={{ color: s.color }}>
                        {s.value}
                        <span class="vm-inv-unit">{s.unit}</span>
                      </div>
                      <div class="vm-inv-label">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div class="vm-device-extra">
                  <div class="vm-device-extra-row">
                    <span class="vm-de-label">通讯正常率</span>
                    <div class="vm-de-bar-bg"><div class="vm-de-bar" style="width:96%;background:#10B981;" /></div>
                    <span class="vm-de-val" style={{ color: '#10B981' }}>96%</span>
                  </div>
                  <div class="vm-device-extra-row">
                    <span class="vm-de-label">平均负载率</span>
                    <div class="vm-de-bar-bg"><div class="vm-de-bar" style="width:78%;background:#1acaf0;" /></div>
                    <span class="vm-de-val" style={{ color: '#1acaf0' }}>78%</span>
                  </div>
                  <div class="vm-device-extra-row">
                    <span class="vm-de-label">转换效率</span>
                    <div class="vm-de-bar-bg"><div class="vm-de-bar" style="width:98.5%;background:#FBBF24;" /></div>
                    <span class="vm-de-val" style={{ color: '#FBBF24' }}>98.5%</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card title="实时报警列表（滚动播放其中5条）" class="vm-card-alarm">
              <div class="vm-alarm-wrap">
                <div class="vm-alarm-scroll">
                  {[...ALARM_LIST, ...ALARM_LIST].map((a, i) => (
                    <div class={`vm-alarm-row vm-alarm-${a.level}`} key={i}>
                      <span class="vm-alarm-time">{a.time}</span>
                      <span class="vm-alarm-msg">{a.msg}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </Skeleton>
  );
});
