import * as echarts from 'echarts';

// 与现有页面保持一致的颜色
var fontColor = "#D8DBDF";
var axisColor = "#397cbc";

// ── 年度碳排放：光滑面积图（2025年7-12月）──────────────────
export function tanhPaiFn() {
  const chart = echarts.init(document.querySelector('.chart-tanh-pai') as HTMLElement);
  const months = ['7月', '8月', '9月', '10月', '11月', '12月'];
  const values = [1735.14, 1759.01, 1711.17, 1725.23, 1697.12, 1687.39];

  const option = {
    grid: { left: 0, right: 20, top: 36, bottom: 0, containLabel: true },
    tooltip: {
      show: true, trigger: 'axis',
      backgroundColor: 'rgba(2,10,30,0.92)',
      borderColor: '#0af',
      textStyle: { color: '#c8e8ff', fontSize: 20 },
    },
    legend: {
      show: true, right: 16, top: 6,
      icon: 'line',
      itemWidth: 28, itemHeight: 3,
      textStyle: { color: fontColor, fontSize: 19 },
      data: ['碳排放量'],
    },
    xAxis: [{
      type: 'category',
      boundaryGap: false,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 21 },
      splitLine: { show: false },
      data: months,
    }],
    yAxis: [{
      type: 'value',
      min: 0,
      max: 2100,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 19 },
      splitLine: { lineStyle: { color: 'rgba(56,66,103,0.8)', width: 1, type: 'dashed' }, show: true },
    }],
    series: [{
      name: '碳排放量',
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: { color: '#1acaf0', width: 3, shadowColor: 'rgba(26,202,240,0.6)', shadowBlur: 8 },
      itemStyle: { color: '#1acaf0' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(26,202,240,0.65)' },
          { offset: 0.6, color: 'rgba(26,202,240,0.15)' },
          { offset: 1, color: 'rgba(7,44,90,0.05)' },
        ]),
      },
      data: values,
    }],
  };
  chart.setOption(option);
}

// ── 碳足迹 3D 柱状图（pictorialBar 椭圆顶底面 + 渐变柱体）──
export function ccerHuanFn() {
  const chart = echarts.init(document.querySelector('.chart-ccer-huan') as HTMLElement);
  const categories = ['电', '热量', '冷量', '水', '天然气', '光伏发电', '绿植碳汇', '太阳能', '地源热泵'];
  const values = [1400, 1500, 800, 1650, 1750, 2400, 1900, 1550, 1300];

  // 前5项排放源：橙红渐变；后4项清洁/减排：青蓝渐变
  const getColor = (params: any) => {
    if (params.dataIndex < 5) {
      return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: '#FF6B35' },
        { offset: 1, color: '#e83030' },
      ]);
    }
    return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#1acaf0' },
      { offset: 1, color: '#0e9abe' },
    ]);
  };
  const getCapColor = (params: any) => {
    if (params.dataIndex < 5) {
      return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: '#FF9A22' },
        { offset: 1, color: '#FF6B35' },
      ]);
    }
    return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#12B9DB' },
      { offset: 1, color: '#6F8EF2' },
    ]);
  };

  chart.setOption({
    title: { text: '单位: Kg', left: 16, top: 6, textStyle: { color: fontColor, fontSize: 17 } },
    tooltip: { trigger: 'axis', textStyle: { color: '#fff', fontSize: 19 }, backgroundColor: 'rgba(0,30,70,0.85)' },
    grid: { left: 0, right: 20, top: 38, bottom: 0, containLabel: true },
    xAxis: {
      type: 'category',
      data: categories,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 18, margin: 14 },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 3000,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 17 },
      splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
    },
    series: [
      // 底部椭圆面
      {
        type: 'pictorialBar',
        symbolSize: [32, 11],
        symbolOffset: [0, 5],
        z: 12,
        itemStyle: { color: getCapColor },
        data: values.map(() => 1),
      },
      // 柱体
      {
        type: 'bar',
        barWidth: 32,
        itemStyle: { color: getColor, opacity: 0.85 },
        data: values,
      },
      // 顶部椭圆面
      {
        type: 'pictorialBar',
        symbolSize: [32, 11],
        symbolOffset: [0, -5],
        symbolPosition: 'end',
        z: 12,
        itemStyle: { color: getCapColor },
        data: values,
      },
    ],
  });
}

// ── 广西光伏电价走势圆滑折线图（2021-2025）──────────────
export function gxFdlFn() {
  const chart = echarts.init(document.querySelector('.chart-gx-fdl') as HTMLElement);
  const option = {
    grid: { left: 0, right: 20, top: 46, bottom: 0, containLabel: true },
    tooltip: { show: true, trigger: 'axis' },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 16, itemHeight: 7, itemGap: 40,
      textStyle: { color: fontColor, fontSize: 22 },
      data: ['分布式（元/度）', '集中式（元/度）'],
    },
    xAxis: [{
      type: 'category',
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 22 },
      splitLine: { show: false },
      data: ['2021', '2022', '2023', '2024', '2025'],
    }],
    yAxis: [{
      type: 'value',
      min: 0.25,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { formatter: (v: number) => v.toFixed(2), color: fontColor, fontSize: 20 },
      splitLine: { lineStyle: { color: '#384267', width: 1, type: 'dashed' }, show: true },
    }],
    series: [
      {
        name: '分布式（元/度）',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 9,
        lineStyle: { color: '#00FF96', width: 3 },
        itemStyle: { color: '#00FF96' },
        data: [0.4207, 0.4207, 0.4207, 0.4207, 0.4207],
      },
      {
        name: '集中式（元/度）',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 9,
        lineStyle: { color: '#1acaf0', width: 3 },
        itemStyle: { color: '#1acaf0' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
            { offset: 0, color: 'rgba(7,44,90,0.2)' },
            { offset: 1, color: 'rgba(26,202,240,0.35)' },
          ]),
        },
        data: [0.4207, 0.38, 0.38, 0.38, 0.30],
      },
    ],
  };
  chart.setOption(option);
}

// ── CCER市场行情：3D柱体 + 圆滑折线 ─────────────────────
export function ccerScFn() {
  const chart = echarts.init(document.querySelector('.chart-ccer-sc') as HTMLElement);
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  const volumes = [25, 18, 10, 28, 26, 20, 35, 40, 60, 100, 235, 288];
  const prices = [107, 105, 100, 92, 88, 85, 82, 80, 78, 72, 65, 58];

  const barBody = new echarts.graphic.LinearGradient(0, 0, 0.5, 0, [
    { offset: 0, color: '#0e9abe' },
    { offset: 1, color: '#1acaf0' },
  ]);
  const capColor = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#12B9DB' },
    { offset: 1, color: '#6F8EF2' },
  ]);

  const option = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, textStyle: { color: fontColor, fontSize: 18 } },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 14, itemHeight: 7, itemGap: 40,
      textStyle: { color: fontColor, fontSize: 22 },
      data: ['成交量（万吨）', '均价（元/吨）'],
    },
    grid: { left: 0, right: 50, top: 48, bottom: 0, containLabel: true },
    xAxis: [{
      type: 'category',
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 19 },
      splitLine: { show: false },
      data: months,
    }],
    yAxis: [
      {
        type: 'value',
        name: '万吨',
        nameTextStyle: { color: fontColor, fontSize: 18 },
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 18 },
        splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
      },
      {
        type: 'value',
        name: '元/吨',
        nameTextStyle: { color: fontColor, fontSize: 18 },
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 18 },
        splitLine: { show: false },
      },
    ],
    series: [
      // 底部圆面
      {
        type: 'pictorialBar',
        yAxisIndex: 0,
        symbolSize: [28, 9],
        symbolOffset: [0, 4],
        z: 12,
        itemStyle: { color: capColor },
        data: volumes.map(() => 1),
      },
      // 柱体
      {
        name: '成交量（万吨）',
        type: 'bar',
        yAxisIndex: 0,
        barWidth: 28,
        itemStyle: { color: barBody, opacity: 0.85 },
        data: volumes,
      },
      // 顶部圆面
      {
        type: 'pictorialBar',
        yAxisIndex: 0,
        symbolSize: [28, 9],
        symbolOffset: [0, -4],
        symbolPosition: 'end',
        z: 12,
        itemStyle: { color: capColor },
        data: volumes,
      },
      // 圆滑折线
      {
        name: '均价（元/吨）',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbol: 'circle',
        symbolSize: 7,
        lineStyle: { color: '#00FF96', width: 3 },
        itemStyle: { color: '#00FF96' },
        data: prices,
        z: 20,
      },
    ],
  };
  chart.setOption(option);
}

// ── 碳减排量横向条形图（2025年7-12月）────────────────
export function tanJpFn() {
  const chart = echarts.init(document.querySelector('.chart-tan-jp') as HTMLElement);
  const months = ['12月', '11月', '10月', '9月', '8月', '7月'];
  const values = [1100, 1080, 1200, 1150, 1020, 950];

  var option = {
    grid: { left: 0, right: 20, top: 10, bottom: 0, containLabel: true },
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      textStyle: { color: fontColor, fontSize: 20 },
    },
    xAxis: [{
      type: 'value',
      min: 800,
      max: 1400,
      axisLabel: { color: fontColor, fontSize: 20 },
      axisLine: { lineStyle: { color: axisColor } },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
    }],
    yAxis: [{
      type: 'category',
      data: months,
      axisLabel: { color: fontColor, fontSize: 24 },
      axisLine: { lineStyle: { color: axisColor } },
      axisTick: { show: false },
    }],
    series: [
      { // 底部椭圆片
        name: '',
        type: 'pictorialBar',
        symbolSize: [12, 26],
        symbolOffset: [-5, 0],
        z: 12,
        symbolPosition: 'start',
        itemStyle: {
          color: function () {
            return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#12B9DB' },
              { offset: 1, color: '#6F8EF2' },
            ]);
          },
        },
        data: values.map(() => 1),
      },
      {
        name: '碳减排量（万吨）',
        type: 'bar',
        barWidth: 26,
        itemStyle: {
          color: function () {
            return new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: '#1acaf0' },
              { offset: 1, color: '#0e9abe' },
            ]);
          },
          opacity: 0.85,
        },
        label: {
          show: true,
          position: 'right',
          color: fontColor,
          fontSize: 22,
          formatter: '{c} 万吨',
        },
        data: values,
      },
      { // 顶部椭圆片
        name: '',
        type: 'pictorialBar',
        symbolSize: [12, 26],
        symbolOffset: [5, 0],
        z: 12,
        symbolPosition: 'end',
        itemStyle: {
          color: function () {
            return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#12B9DB' },
              { offset: 1, color: '#6F8EF2' },
            ]);
          },
        },
        data: values,
      },
    ],
  };
  chart.setOption(option);
}
