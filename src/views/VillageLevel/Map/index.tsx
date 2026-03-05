import { defineComponent, onMounted, onBeforeUnmount, nextTick, ref } from 'vue';
import * as echarts from 'echarts';
import geoJson from './guangxi.json';
import './style.less';

const GUANGXI_CITIES = [
  { name: '南宁市', power: 48.27, carbon: 6020 },
  { name: '柳州市', power: 60.93, carbon: 6750 },
  { name: '桂林市', power: 29.06, carbon: 4000 },
  { name: '北海市', power: 42.74, carbon: 3000 },
  { name: '贵港市', power: 29.84, carbon: 4400 },
  { name: '崇左市', power: 59.00, carbon: 2150 },
  { name: '来宾市', power: 60.30, carbon: 3200 },
  { name: '贺州市', power: 28.87, carbon: 2650 },
  { name: '玉林市', power: 33.30, carbon: 3700 },
  { name: '百色市', power: 233.84, carbon: 5750 },
  { name: '河池市', power: 29.51, carbon: 2350 },
  { name: '梧州市', power: 42.85, carbon: 3400 },
  { name: '钦州市', power: 52.90, carbon: 5250 },
  { name: '防城港市', power: 36.82, carbon: 4750 },
];

const MAP_NAME = 'guangxi';

export default defineComponent({
  setup() {
    const activeTab = ref<'power' | 'carbon'>('power');
    const mapReady = ref(false);
    const errorMsg = ref('');
    let chart: echarts.ECharts | null = null;
    let geoCoordMap: Record<string, [number, number]> = {};

    const buildOption = (type: 'power' | 'carbon'): echarts.EChartsOption => {
      const isPower = type === 'power';
      const maxVal = isPower ? 250 : 7200;
      const unit = isPower ? '亿千瓦时' : '万吨';

      // ── 主题色：发电量=蓝，碳排放=绿 ──────────────────────
      const theme = isPower
        ? {
            areaGradient: ['rgba(3,27,78,0.75)', 'rgba(58,149,253,0.75)'],
            border: '#c0f3fb',
            shadow1: 'rgba(172,122,255,0.5)',
            shadow2: 'rgba(65,214,255,1)',
            shadow3: 'rgba(58,149,253,1)',
            shadow4: 'rgba(29,111,165,0.8)',
            geo1Border: 'rgba(58,149,253,0.8)',
            geo2Border: 'rgba(58,149,253,0.6)',
            geo3Border: 'rgba(58,149,253,0.4)',
            geo4Border: 'rgba(5,9,57,0.8)',
            emphasis: 'rgba(0,254,233,0.55)',
            emphBorder: '#7fffff',
          }
        : {
            areaGradient: ['rgba(3,55,20,0.75)', 'rgba(30,200,90,0.75)'],
            border: '#a0f5c0',
            shadow1: 'rgba(50,200,80,0.5)',
            shadow2: 'rgba(50,255,120,1)',
            shadow3: 'rgba(30,200,80,1)',
            shadow4: 'rgba(20,120,50,0.8)',
            geo1Border: 'rgba(30,200,80,0.8)',
            geo2Border: 'rgba(30,200,80,0.6)',
            geo3Border: 'rgba(30,200,80,0.4)',
            geo4Border: 'rgba(5,40,15,0.8)',
            emphasis: 'rgba(100,255,150,0.55)',
            emphBorder: '#7fff9f',
          };

      const currentData = GUANGXI_CITIES.map(c => ({
        name: c.name,
        value: isPower ? c.power : c.carbon,
      }));

      // 每座城市的立柱高度（地图变大后缩短柱高，避免超出地图区）
      const toolTipData = currentData.map(item => ({
        name: item.name,
        value: item.value,
        height: (item.value / maxVal) * 1.2 + 0.15,
      }));

      function lineData() {
        return toolTipData.map(item => {
          const coord = geoCoordMap[item.name];
          if (!coord) return null;
          return { coords: [[coord[0], coord[1]], [coord[0], coord[1] + item.height]] };
        }).filter(Boolean);
      }

      function scatterData() {
        return toolTipData.map(item => {
          const coord = geoCoordMap[item.name];
          if (!coord) return null;
          return [coord[0], coord[1] + item.height + 0.25, item];
        }).filter(Boolean);
      }

      function convertData(data: typeof currentData) {
        return data.map(item => {
          const coord = geoCoordMap[item.name];
          if (!coord) return null;
          return { name: item.name, value: [...coord, item.value] };
        }).filter(Boolean);
      }

      // 每个城市中心常驻显示数值（城市名由 geo 的 label 显示）
      function valueLabelData() {
        return currentData.map(item => {
          const coord = geoCoordMap[item.name];
          if (!coord) return null;
          return [coord[0], coord[1], item.value, item.name];
        }).filter(Boolean);
      }

      return {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(2,10,30,0.92)',
          borderColor: '#0af',
          borderWidth: 1,
          padding: [10, 18],
          textStyle: { color: '#c8e8ff', fontSize: 22 },
          formatter: (params: any) => {
            const name = params.name || params.data?.[2]?.name;
            const val = params.data?.[2]?.value ?? params.value;
            if (!name) return '';
            return `<span style="color:#3FD0FF;font-size:24px;font-weight:bold">${name}</span><br/>`
              + `${isPower ? '发电量' : '碳排放量'}：<span style="color:#0ef0c8">${val} ${unit}</span>`;
          },
        },
        geo: [
          // ── 主交互层 ───────────────────────────────────────
          {
            map: MAP_NAME,
            layoutCenter: ['50%', '50%'],
            layoutSize: '180%',
            zoom: 0.715,
            aspectScale: 1,
            roam: false,
            label: { show: true, color: '#d4eeff', fontSize: 18, fontFamily: 'Microsoft YaHei' },
            emphasis: {
              label: { show: true, color: '#fff', fontWeight: 'bold' },
              itemStyle: { areaColor: theme.emphasis, borderColor: theme.emphBorder, borderWidth: 2 },
            },
            itemStyle: {
              areaColor: {
                type: 'linear', x: 1200, y: 0, x2: 0, y2: 0, global: true,
                colorStops: [
                  { offset: 0, color: theme.areaGradient[0] },
                  { offset: 1, color: theme.areaGradient[1] },
                ],
              },
              borderColor: theme.border,
              borderWidth: 1.5,
              shadowColor: '#8cd3ef',
              shadowOffsetY: 10,
              shadowBlur: 120,
            },
          } as any,
          // ── 第一阴影层 ─────────────────────────────────────
          {
            map: MAP_NAME, zlevel: -1, aspectScale: 1, zoom: 0.715,
            layoutCenter: ['50%', '51%'], layoutSize: '180%', roam: false, silent: true,
            itemStyle: {
              borderWidth: 1, borderColor: theme.geo1Border,
              shadowColor: theme.shadow1, shadowOffsetY: 5, shadowBlur: 15,
              areaColor: 'rgba(5,21,35,0.1)',
            },
          } as any,
          // ── 第二阴影层 ─────────────────────────────────────
          {
            map: MAP_NAME, zlevel: -2, aspectScale: 1, zoom: 0.715,
            layoutCenter: ['50%', '52%'], layoutSize: '180%', roam: false, silent: true,
            itemStyle: {
              borderWidth: 1, borderColor: theme.geo2Border,
              shadowColor: theme.shadow2, shadowOffsetY: 5, shadowBlur: 15,
              areaColor: 'transparent',
            },
          } as any,
          // ── 第三阴影层 ─────────────────────────────────────
          {
            map: MAP_NAME, zlevel: -3, aspectScale: 1, zoom: 0.715,
            layoutCenter: ['50%', '53%'], layoutSize: '180%', roam: false, silent: true,
            itemStyle: {
              borderWidth: 1, borderColor: theme.geo3Border,
              shadowColor: theme.shadow3, shadowOffsetY: 15, shadowBlur: 10,
              areaColor: 'transparent',
            },
          } as any,
          // ── 底层厚度层 ─────────────────────────────────────
          {
            map: MAP_NAME, zlevel: -4, aspectScale: 1, zoom: 0.715,
            layoutCenter: ['50%', '54%'], layoutSize: '180%', roam: false, silent: true,
            itemStyle: {
              borderWidth: 5, borderColor: theme.geo4Border,
              shadowColor: theme.shadow4, shadowOffsetY: 15, shadowBlur: 10,
              areaColor: 'rgba(5,21,35,0.1)',
            },
          } as any,
        ],
        series: [
          // 地图着色（城市名由上方 geo 的 label 显示）
          { type: 'map', map: MAP_NAME, geoIndex: 0, animation: false, data: currentData },
          // 每个城市中心常驻显示数值（小点 + 标签，确保能渲染）
          {
            type: 'scatter',
            coordinateSystem: 'geo',
            geoIndex: 0,
            zlevel: 4,
            data: valueLabelData(),
            symbol: 'circle',
            symbolSize: 6,
            itemStyle: { color: 'rgba(255,255,255,0.9)', borderColor: '#0af', borderWidth: 1 },
            label: {
              show: true,
              position: 'bottom',
              formatter: (params: any) => `${params.data[2]} ${unit}`,
              color: '#fff',
              fontSize: 14,
              fontWeight: 'bold',
              backgroundColor: 'rgba(0,25,50,0.85)',
              padding: [3, 6],
              borderRadius: 4,
            },
            silent: true,
          },
          // 3D 柱状体主干
          {
            type: 'lines', coordinateSystem: 'geo', geoIndex: 0, zlevel: 5,
            effect: { show: false },
            lineStyle: { width: 7, color: 'rgba(249,105,13,0.75)', opacity: 1, curveness: 0 },
            silent: true,
            data: lineData(),
          },
          // 柱状体顶部标签（隐藏圆圈，只保留标签）
          {
            type: 'scatter', coordinateSystem: 'geo', geoIndex: 0, zlevel: 6,
            label: {
              show: true,
              formatter: (params: any) => {
                const item = params.data[2];
                return `{tline|${item.name}}\n{fline|${item.value} ${unit}}`;
              },
              rich: {
                fline: { color: '#fff', fontSize: 18, fontWeight: 'bold', lineHeight: 24 },
                tline: { color: '#ABF8FF', fontSize: 16, lineHeight: 22 },
              },
              position: 'top',
            },
            itemStyle: { color: 'transparent', opacity: 0 },
            symbol: 'circle', symbolSize: [0, 0],
            data: scatterData(),
          },
          // 涟漪光晕
          {
            type: 'effectScatter', coordinateSystem: 'geo', geoIndex: 0, zlevel: 4,
            data: convertData(currentData),
            showEffectOn: 'render',
            rippleEffect: { scale: 4, brushType: 'stroke' },
            label: { show: false },
            symbol: 'circle', symbolSize: [18, 9],
            itemStyle: { color: '#16ffff', shadowBlur: 10, shadowColor: '#16ffff' },
          },
        ],
      };
    };

    const switchTab = (type: 'power' | 'carbon') => {
      activeTab.value = type;
      chart?.setOption(buildOption(type), { notMerge: true });
    };

    onMounted(async () => {
      try {
        echarts.registerMap(MAP_NAME, geoJson as any);

        // 从 GeoJSON 提取城市中心坐标
        geoCoordMap = {};
        ((geoJson as any).features || []).forEach((v: any) => {
          const name: string = v.properties?.name;
          const cp: [number, number] = v.properties?.cp || v.properties?.center;
          if (name && cp) geoCoordMap[name] = cp;
        });

        mapReady.value = true;

        await nextTick();

        const el = document.querySelector('.gx-map-chart') as HTMLElement;
        if (!el) { console.warn('[Map] 找不到 .gx-map-chart 容器'); return; }

        chart = echarts.init(el);
        chart.setOption(buildOption(activeTab.value));
      } catch (e: any) {
        console.warn('[GuangxiMap] 地图加载失败', e);
        errorMsg.value = `地图加载失败：${e?.message ?? e}`;
        mapReady.value = true;
      }
    });

    onBeforeUnmount(() => {
      chart?.dispose();
    });

    return () => (
      <div class="vl-center">
        {/* 顶部切换标签 */}
        <div class="vlc-tabs">
          <div class={['gx-tab', activeTab.value === 'power' && 'active']} onClick={() => switchTab('power')}>
            发电量
          </div>
          <div class={['gx-tab', activeTab.value === 'carbon' && 'active']} onClick={() => switchTab('carbon')}>
            碳排放量
          </div>
        </div>

        {/* 图表容器：始终渲染，避免 nextTick 后找不到 DOM */}
        <div class="gx-map-chart" />

        {/* 加载 / 错误遮罩 */}
        {!mapReady.value && <div class="gx-overlay">地图数据加载中...</div>}
        {errorMsg.value && <div class="gx-overlay gx-error">{errorMsg.value}</div>}

        <div class="gx-note">碳排放量为估算范围，暂无官方发布数据</div>
      </div>
    );
  },
});
