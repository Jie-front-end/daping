import * as echarts from 'echarts';

const fontColor = '#D8DBDF';
const axisColor = '#397cbc';

// ── 1. 国家绿色贷款：3D柱（新增）+ 折线（余额）双轴组合图 ──
export function greenLoanRingsFn() {
  const chart = echarts.init(document.querySelector('.chart-green-loan') as HTMLElement);
  const years = ['2021', '2022', '2023', '2024', '2025'];
  const newAdd  = [3.86, 6.01, 8.48, 6.52, 7.72];
  const balance = [15.90, 22.03, 30.08, 36.60, 44.77];
  const growth  = ['33%', '38.5%', '36.5%', '21.7%', '20.2%'];

  const barBody = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#1acaf0' },
    { offset: 1, color: '#0e9abe' },
  ]);
  const capColor = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#12B9DB' },
    { offset: 1, color: '#6F8EF2' },
  ]);

  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      textStyle: { color: '#fff', fontSize: 17 },
      backgroundColor: 'rgba(0,15,50,0.92)',
      formatter: (params: any[]) => {
        const i = params[0].dataIndex;
        return `<b style="color:#91b8d4">${years[i]}年</b><br/>
          新增：<b style="color:#1acaf0">${newAdd[i]} 万亿</b><br/>
          年末余额：<b style="color:#FFE16A">${balance[i]} 万亿</b><br/>
          增速：<b style="color:#00FF96">${growth[i]}</b>`;
      },
    },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 14, itemHeight: 6, itemGap: 30,
      textStyle: { color: fontColor, fontSize: 18 },
      data: ['全年新增（万亿）', '年末余额（万亿）'],
    },
    grid: { left: 0, right: 55, top: 42, bottom: 0, containLabel: true },
    xAxis: [{
      type: 'category', data: years,
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 19 },
    }],
    yAxis: [
      {
        type: 'value', name: '万亿',
        nameTextStyle: { color: fontColor, fontSize: 16 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 17 },
        splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
      },
      {
        type: 'value', name: '余额',
        nameTextStyle: { color: '#FFE16A', fontSize: 15 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: '#FFE16A', fontSize: 15 },
        splitLine: { show: false },
      },
    ],
    series: [
      // 底部圆面
      { type: 'pictorialBar', yAxisIndex: 0, symbolSize: [32, 11], symbolOffset: [0, 4], z: 12, itemStyle: { color: capColor }, data: newAdd.map(() => 1) },
      // 柱体（新增）
      {
        name: '全年新增（万亿）',
        type: 'bar', yAxisIndex: 0, barWidth: 32,
        itemStyle: { color: barBody, opacity: 0.88 },
        label: {
          show: true, position: 'top', color: '#1acaf0', fontSize: 16, fontFamily: 'neirong',
          formatter: (p: any) => `+${growth[p.dataIndex]}`,
        },
        data: newAdd,
      },
      // 顶部圆面
      { type: 'pictorialBar', yAxisIndex: 0, symbolSize: [32, 11], symbolOffset: [0, -4], symbolPosition: 'end', z: 12, itemStyle: { color: capColor }, data: newAdd },
      // 折线（余额）
      {
        name: '年末余额（万亿）',
        type: 'line', yAxisIndex: 1, smooth: true,
        symbol: 'circle', symbolSize: 8,
        lineStyle: { color: '#FFE16A', width: 3 },
        itemStyle: { color: '#FFE16A' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
            { offset: 0, color: 'rgba(255,225,106,0.03)' },
            { offset: 1, color: 'rgba(255,225,106,0.25)' },
          ]),
        },
        data: balance,
        z: 20,
      },
    ],
  });
}

// ── 2. CCER、绿证、碳配额授信规模环形图（2025年）────────────
export function ccerCreditFn() {
  const chart = echarts.init(document.querySelector('.chart-ccer-credit') as HTMLElement);
  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', textStyle: { color: '#fff', fontSize: 18 } },
    legend: { show: false },
    series: [{
      type: 'pie',
      radius: ['42%', '66%'],
      center: ['50%', '50%'],
      label: {
        color: fontColor,
        fontSize: 17,
        lineHeight: 22,
        formatter: '{b}\n{c}亿',
      },
      labelLine: { lineStyle: { color: 'rgba(145,184,212,0.5)' } },
      color: ['#1acaf0', '#00FF96', '#FFE16A'],
      data: [
        { name: 'CCER质押', value: 200 },
        { name: '绿证质押', value: 1212 },
        { name: '碳配额质押', value: 1100 },
      ],
    }],
  });
}

// ── 3. 质押贷款利率趋势折线（LPR利差，单位BP）───────────────
export function interestRateFn() {
  const chart = echarts.init(document.querySelector('.chart-interest-rate') as HTMLElement);
  const years = ['2021', '2022', '2023', '2024', '2025'];
  const option = {
    grid: { left: 0, right: 20, top: 50, bottom: 0, containLabel: true },
    tooltip: {
      trigger: 'axis',
      textStyle: { color: '#fff', fontSize: 17 },
      backgroundColor: 'rgba(0,20,60,0.9)',
      formatter: (params: any[]) => {
        let s = `<b>${params[0].axisValue}</b><br/>`;
        params.forEach(p => {
          if (p.value !== null && p.value !== undefined) {
            s += `${p.marker}${p.seriesName}：<b>${p.value} BP</b><br/>`;
          }
        });
        return s;
      },
    },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 14, itemHeight: 6, itemGap: 30,
      textStyle: { color: fontColor, fontSize: 17 },
      data: ['碳配额质押', 'CCER质押', '绿证质押'],
    },
    xAxis: [{
      type: 'category',
      data: years,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 18 },
    }],
    yAxis: [{
      type: 'value',
      name: 'BP',
      nameTextStyle: { color: '#91b8d4', fontSize: 15 },
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 16 },
      splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
    }],
    series: [
      {
        name: '碳配额质押',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { color: '#1acaf0', width: 3 },
        itemStyle: { color: '#1acaf0' },
        connectNulls: false,
        data: [100, 65, 50, 0, 15],
      },
      {
        name: 'CCER质押',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { color: '#00FF96', width: 3 },
        itemStyle: { color: '#00FF96' },
        connectNulls: false,
        data: [null, null, null, 75, 0],
      },
      {
        name: '绿证质押',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { color: '#FFE16A', width: 3 },
        itemStyle: { color: '#FFE16A' },
        connectNulls: false,
        data: [null, null, null, 75, 55],
      },
    ],
  };
  chart.setOption(option);
}

// ── 4. CCER市场行情（3D柱 + 圆滑折线）───────────────────────
export function ccerMarketFn() {
  const chart = echarts.init(document.querySelector('.chart-ccer-market') as HTMLElement);
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  const volumes = [25, 18, 10, 28, 26, 20, 35, 40, 60, 100, 235, 288];
  const prices = [107, 105, 100, 92, 88, 85, 82, 80, 78, 72, 65, 58];

  // 碳金融：柱形图绿色
  const barBody = new echarts.graphic.LinearGradient(0, 0, 0.5, 0, [
    { offset: 0, color: '#34D399' }, { offset: 1, color: '#10B981' },
  ]);
  const capColor = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: '#6EE7B7' }, { offset: 1, color: '#10B981' },
  ]);

  chart.setOption({
    tooltip: { trigger: 'axis', textStyle: { color: fontColor, fontSize: 17 } },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 13, itemHeight: 6, itemGap: 40,
      textStyle: { color: fontColor, fontSize: 19 },
      data: ['成交量（万吨）', '均价（元/吨）'],
    },
    grid: { left: 0, right: 50, top: 44, bottom: 0, containLabel: true },
    xAxis: [{
      type: 'category',
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 18 },
      data: months,
    }],
    yAxis: [
      {
        type: 'value', name: '万吨',
        nameTextStyle: { color: fontColor, fontSize: 17 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 17 },
        splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
      },
      {
        type: 'value', name: '元/吨',
        nameTextStyle: { color: fontColor, fontSize: 17 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 17 },
        splitLine: { show: false },
      },
    ],
    series: [
      { type: 'pictorialBar', yAxisIndex: 0, symbolSize: [28, 9], symbolOffset: [0, 4], z: 12, itemStyle: { color: capColor }, data: volumes.map(() => 1) },
      { name: '成交量（万吨）', type: 'bar', yAxisIndex: 0, barWidth: 28, itemStyle: { color: barBody, opacity: 0.85 }, data: volumes },
      { type: 'pictorialBar', yAxisIndex: 0, symbolSize: [28, 9], symbolOffset: [0, -4], symbolPosition: 'end', z: 12, itemStyle: { color: capColor }, data: volumes },
      { name: '均价（元/吨）', type: 'line', yAxisIndex: 1, smooth: true, symbol: 'circle', symbolSize: 7, lineStyle: { color: '#FBBF24', width: 3, shadowColor: 'rgba(251,191,36,0.6)', shadowBlur: 8 }, itemStyle: { color: '#FBBF24' }, data: prices, z: 20 },
    ],
  });
}

// ── 5. 全球银价 + 多晶硅价格走势（2021-2025）────────────────
export function silverSiliconFn() {
  const chart = echarts.init(document.querySelector('.chart-silver-silicon') as HTMLElement);
  const years = ['2021', '2022', '2023', '2024', '2025'];
  chart.setOption({
    grid: { left: 0, right: 60, top: 50, bottom: 0, containLabel: true },
    tooltip: {
      trigger: 'axis',
      textStyle: { color: '#fff', fontSize: 17 },
      backgroundColor: 'rgba(0,20,60,0.9)',
    },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 14, itemHeight: 6, itemGap: 30,
      textStyle: { color: fontColor, fontSize: 19 },
      data: ['银价（美元/盎司）', '多晶硅（万元/吨）'],
    },
    xAxis: [{
      type: 'category', data: years,
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 20 },
    }],
    yAxis: [
      {
        type: 'value', name: '美元/盎司',
        nameTextStyle: { color: fontColor, fontSize: 15 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 17 },
        splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
      },
      {
        type: 'value', name: '万元/吨',
        nameTextStyle: { color: fontColor, fontSize: 15 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: fontColor, fontSize: 17 },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '银价（美元/盎司）',
        type: 'line', smooth: true, yAxisIndex: 0,
        symbol: 'circle', symbolSize: 9,
        lineStyle: { color: '#FFE16A', width: 3 },
        itemStyle: { color: '#FFE16A' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
            { offset: 0, color: 'rgba(255,225,106,0.05)' },
            { offset: 1, color: 'rgba(255,225,106,0.3)' },
          ]),
        },
        data: [30.08, 26.175, 26.10, 34.86, 83.94],
      },
      {
        name: '多晶硅（万元/吨）',
        type: 'line', smooth: true, yAxisIndex: 1,
        symbol: 'circle', symbolSize: 9,
        lineStyle: { color: '#1acaf0', width: 3 },
        itemStyle: { color: '#1acaf0' },
        data: [11.70, 27.10, 11.72, 4.73, 4.51],
      },
    ],
  });
}

// ── 6. 有色金属商品指数横向 3D 柱图（2025年）────────────────
export function metalIndexFn() {
  const chart = echarts.init(document.querySelector('.chart-metal-index') as HTMLElement);
  const metals = ['铅', '铝', '锌', '铜', '镍', '钴'];
  const values = [1.7, 2.1, 2.3, 8.1, 12.4, 26.7];
  const colors = ['#218FF7', '#1acaf0', '#00d4c7', '#00FF96', '#FFE16A', '#FF6B35'];

  const capColor = (idx: number) => new echarts.graphic.LinearGradient(0, 0, 1, 0, [
    { offset: 0, color: colors[idx] },
    { offset: 1, color: colors[idx] + '80' },
  ]);

  chart.setOption({
    grid: { left: 0, right: 80, top: 10, bottom: 0, containLabel: true },
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      textStyle: { color: fontColor, fontSize: 17 },
      formatter: (p: any[]) => `${p[1]?.axisValue}：<b>${p[1]?.value} 万元/吨</b>`,
    },
    xAxis: [{
      type: 'value',
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 16 },
      splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
    }],
    yAxis: [{
      type: 'category', data: metals,
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 20 },
    }],
    series: [
      {
        type: 'pictorialBar',
        symbolSize: [10, 24], symbolOffset: [-4, 0], z: 12, symbolPosition: 'start',
        itemStyle: { color: (p: any) => capColor(p.dataIndex) },
        data: values.map(() => 1),
      },
      {
        name: '价格（万元/吨）',
        type: 'bar', barWidth: 24,
        itemStyle: {
          color: (p: any) => new echarts.graphic.LinearGradient(1, 0, 0, 0, [
            { offset: 0, color: colors[p.dataIndex] },
            { offset: 1, color: colors[p.dataIndex] + '55' },
          ]),
          opacity: 0.85,
        },
        label: {
          show: true, position: 'right',
          color: fontColor, fontSize: 18,
          formatter: '{c} 万元',
        },
        data: values,
      },
      {
        type: 'pictorialBar',
        symbolSize: [10, 24], symbolOffset: [4, 0], z: 12, symbolPosition: 'end',
        itemStyle: { color: (p: any) => capColor(p.dataIndex) },
        data: values,
      },
    ],
  });
}

// ── 7. 汇率走势密集折线（2025年7-12月）──────────────────────
export function exchangeRateFn() {
  const chart = echarts.init(document.querySelector('.chart-exchange-rate') as HTMLElement);

  // 日期轴（取月初月中月末代表节点）
  const dates = [
    '7/1','7/7','7/14','7/21','7/28','8/1','8/11','8/21',
    '9/1','9/10','9/19','9/28','10/9','10/17','10/24','10/31',
    '11/3','11/10','11/18','11/26','12/1','12/10','12/19','12/31',
  ];
  const usd = [
    7.1534,7.1506,7.1491,7.1522,7.1467,7.2105,7.1405,7.1321,
    7.1072,7.1062,7.1128,7.1152,7.1102,7.0949,7.0928,7.0880,
    7.0867,7.0856,7.0872,7.0826,7.0759,7.0753,7.0550,7.0288,
  ];
  const eur = [
    8.4305,8.4084,8.3622,8.3917,8.4099,8.3781,8.3781,8.3287,
    8.3488,8.3488,8.3488,8.3488,8.2590,8.2880,8.2880,8.2880,
    8.2078,8.2078,8.2078,8.2078,8.2568,8.2258,8.2616,8.2355,
  ];

  chart.setOption({
    grid: { left: 0, right: 20, top: 50, bottom: 0, containLabel: true },
    tooltip: {
      trigger: 'axis',
      textStyle: { color: '#fff', fontSize: 16 },
      backgroundColor: 'rgba(0,20,60,0.9)',
    },
    legend: {
      show: true, x: 'center', y: 0, icon: 'rect',
      itemWidth: 14, itemHeight: 6, itemGap: 30,
      textStyle: { color: fontColor, fontSize: 19 },
      data: ['USD/CNY', 'EUR/CNY'],
    },
    xAxis: [{
      type: 'category', data: dates,
      axisTick: { show: false }, axisLine: { show: false },
      axisLabel: { color: fontColor, fontSize: 14, interval: 3, rotate: 30 },
    }],
    yAxis: [
      {
        type: 'value', name: 'USD/CNY',
        min: 7.00, max: 7.25,
        nameTextStyle: { color: '#1acaf0', fontSize: 14 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: '#1acaf0', fontSize: 15 },
        splitLine: { lineStyle: { color: '#384267', type: 'dashed' }, show: true },
      },
      {
        type: 'value', name: 'EUR/CNY',
        min: 8.15, max: 8.50,
        nameTextStyle: { color: '#00FF96', fontSize: 14 },
        axisTick: { show: false }, axisLine: { show: false },
        axisLabel: { color: '#00FF96', fontSize: 15 },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: 'USD/CNY',
        type: 'line', smooth: true, yAxisIndex: 0,
        symbol: 'none',
        lineStyle: { color: '#1acaf0', width: 2.5 },
        itemStyle: { color: '#1acaf0' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
            { offset: 0, color: 'rgba(26,202,240,0.03)' },
            { offset: 1, color: 'rgba(26,202,240,0.2)' },
          ]),
        },
        data: usd,
      },
      {
        name: 'EUR/CNY',
        type: 'line', smooth: true, yAxisIndex: 1,
        symbol: 'none',
        lineStyle: { color: '#00FF96', width: 2.5 },
        itemStyle: { color: '#00FF96' },
        data: eur,
      },
    ],
  });
}
