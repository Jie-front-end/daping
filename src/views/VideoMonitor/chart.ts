import * as echarts from 'echarts';

const fontColor = 'rgba(180,220,255,0.85)';

// ── 1. 近7天发电量折线图 ──────────────────────────────────
export function weekPowerFn() {
  const el = document.querySelector('.chart-week-power') as HTMLElement;
  if (!el) return;
  const chart = echarts.init(el);
  const days = ['03-05', '03-06', '03-07', '03-08', '03-09', '03-10', '03-11'];
  const values = [1.35, 1.28, 1.42, 1.38, 1.33, 1.29, 1.41];

  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      textStyle: { color: '#fff', fontSize: 18 },
      backgroundColor: 'rgba(2,10,30,0.92)',
      borderColor: '#0af',
      formatter: (params: any) => `${params[0].name}<br/>${params[0].value} GWh`,
    },
    grid: { left: 0, right: 20, top: 24, bottom: 0, containLabel: true },
    xAxis: [{
      type: 'category', data: days,
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 20 },
    }],
    yAxis: [{
      type: 'value', name: 'GWh', min: 1.1, max: 1.6,
      nameTextStyle: { color: fontColor, fontSize: 17 },
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 18 },
      splitLine: { lineStyle: { color: '#1e3a5f', type: 'dashed' }, show: true },
    }],
    series: [{
      type: 'line', smooth: true,
      symbol: 'circle', symbolSize: 9,
      lineStyle: { color: '#1acaf0', width: 3, shadowColor: 'rgba(26,202,240,0.5)', shadowBlur: 10 },
      itemStyle: { color: '#1acaf0' },
      label: { show: true, position: 'top', color: '#FBBF24', fontSize: 19, formatter: '{c}' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
          { offset: 0, color: 'rgba(26,202,240,0.02)' },
          { offset: 1, color: 'rgba(26,202,240,0.28)' },
        ]),
      },
      data: values,
    }],
  });
}

// ── 2. 并网点比例饼图（精致环形 + 底部图例完整展示） ───────
export function gridRatioPieFn() {
  const el = document.querySelector('.chart-grid-ratio') as HTMLElement;
  if (!el) return;
  const chart = echarts.init(el);
  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      textStyle: { color: '#fff', fontSize: 20 },
      backgroundColor: 'rgba(2,10,30,0.92)',
      borderColor: '#0af',
      formatter: '{b}：{c}%',
    },
    legend: {
      show: true,
      orient: 'horizontal',
      bottom: 10,
      left: 'center',
      icon: 'circle',
      itemWidth: 16,
      itemHeight: 16,
      itemGap: 40,
      textStyle: { color: fontColor, fontSize: 24, rich: { val: { color: '#1acaf0', fontSize: 26, fontFamily: 'neirong' } } },
      formatter: (name: string) => {
        const map: Record<string, string> = { '1号并网点': '45.37%', '2号并网点': '54.63%' };
        return `${name}  {val|${map[name] || ''}}`;
      },
    },
    series: [
      // 外层装饰环
      {
        type: 'pie',
        radius: ['56%', '58%'],
        center: ['50%', '42%'],
        silent: true,
        label: { show: false },
        itemStyle: { color: 'rgba(26,202,240,0.12)' },
        data: [{ value: 1 }],
      },
      // 主环形图
      {
        type: 'pie',
        radius: ['30%', '50%'],
        center: ['50%', '42%'],
        itemStyle: {
          borderRadius: 6,
          borderColor: 'rgba(0,20,60,0.6)',
          borderWidth: 3,
          shadowBlur: 20,
          shadowColor: 'rgba(26,202,240,0.2)',
        },
        label: {
          show: true,
          fontSize: 24,
          color: '#fff',
          formatter: '{b}\n{d}%',
          textShadowColor: 'rgba(0,0,0,0.6)',
          textShadowBlur: 4,
        },
        labelLine: {
          length: 14,
          length2: 18,
          lineStyle: { color: 'rgba(150,200,240,0.6)', width: 2 },
        },
        data: [
          { value: 45.37, name: '1号并网点', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#36d1dc' }, { offset: 1, color: '#1acaf0' }]) } },
          { value: 54.63, name: '2号并网点', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#fde68a' }, { offset: 1, color: '#FBBF24' }]) } },
        ],
      },
    ],
  });
}
