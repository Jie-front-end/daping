import { defineComponent, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import Swiper from 'swiper';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

import './style.less';
import DigitalAssistant from '@/components/DigitalAssistant';

const img = (name: string) =>
  new URL(`../../assets/image/${name}`, import.meta.url).href;

const homeBg = (name: string) =>
  new URL(`../../assets/home/${name}`, import.meta.url).href;

const STATS = [
  { num: '2,850', unit: '家+', label: '平台服务企业' },
  { num: '158.6', unit: '亿元', label: '碳金融产品规模' },
  { num: '230', unit: '万吨', label: '年减碳贡献' },
  { num: '46', unit: '个', label: '碳金融示范项目' },
];

const SERVICES = [
  {
    name: 'CarbonFinanceProducts',
    title: '碳金融产品',
    sub: '全品类产品体系',
    desc: '覆盖碳配额质押贷款、碳债券、碳期货、CCER等12类核心碳金融产品，为企业提供全方位碳资产盘活与融资支持。',
    image: 'image7.png',
  },
  {
    name: 'PolicyAndMarket',
    title: '政策与行情',
    sub: '三大领域政策聚合',
    desc: '整合光伏产业、碳资产、碳金融18条核心政策，实时追踪全国碳市场行情，助力企业精准把握政策窗口。',
    image: 'image5.png',
  },
  {
    name: 'RiskAndCompliance',
    title: '风险与合规管理',
    sub: '三维风险全覆盖',
    desc: '从政策合规、碳合规到融资风险，识别15个核心风险点，建立风险常态化排查机制，保障企业合规运营。',
    image: 'image6.png',
  },
  {
    name: 'CarbonFinanceProjects',
    title: '碳金融示范项目',
    sub: '六大示范项目入库',
    desc: '精选全国优质碳金融示范案例，覆盖光伏融资、CCER开发、绿色ABS等多种模式，提供可复制绿色金融方案。',
    image: 'image8.png',
  },
];

const NEWS = [
  { date: '2026-02-18', tag: '政策', title: '国家发改委发布光伏行业绿色金融支持政策，碳配额质押贷款利率下调' },
  { date: '2026-02-15', tag: '行情', title: '全国碳市场成交价突破120元/吨，创历史新高，光伏CCER项目收益显著提升' },
  { date: '2026-02-12', tag: '产品', title: '平台首批绿色光伏债券成功发行，募集资金8.5亿元用于清洁能源项目建设' },
  { date: '2026-02-08', tag: '项目', title: '西北地区大型光伏基地碳金融示范项目入库，年减碳量预计超50万吨' },
  { date: '2026-02-01', tag: '政策', title: '碳市场扩围至钢铁水泥等四大行业，覆盖年碳排放量达80亿吨' },
];

const TAG_COLOR: Record<string, string> = {
  政策: '#1d4ed8',
  行情: '#059669',
  产品: '#d97706',
  项目: '#7c3aed',
};

export default defineComponent(() => {
  const router = useRouter();
  let swiper: Swiper | null = null;

  onMounted(() => {
    swiper = new Swiper('.home-swiper', {
      autoplay: { delay: 4500, disableOnInteraction: false },
      loop: true,
      effect: 'fade',
      modules: [Autoplay, EffectFade],
    });
  });

  onUnmounted(() => { swiper?.destroy(); });

  return () => (
    <div class="home-page">

      {/* ===== Hero Banner ===== */}
      <section class="hp-banner">
        <div class="home-swiper swiper">
          <div class="swiper-wrapper">
            {['bj-1.jpg', 'bj-2.jpg', 'bj-3.jpg', 'bj-4.jpg'].map((f, i) => (
              <div key={i} class="swiper-slide">
                <img src={homeBg(f)} alt="" />
              </div>
            ))}
          </div>
        </div>
        <div class="banner-overlay">
          <div class="hp-wrap">
            <div class="banner-label">SMART PHOTOVOLTAIC FINANCE PLATFORM</div>
            <h1>智慧光伏金融服务一体化平台</h1>
            <p>整合碳金融、绿色信贷、风险管理与智能交互于一体<br />为光伏产业提供覆盖全生命周期的专业金融服务</p>
            <div class="banner-btns">
              <button class="btn-solid" onClick={() => router.push({ name: 'CarbonFinanceProducts' })}>
                探索碳金融产品
              </button>
              <button class="btn-line" onClick={() => router.push({ name: 'CarbonDataOverview' })}>
                碳数据总览
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 统计数据 ===== */}
      <section class="hp-stats">
        <div class="hp-wrap stats-row">
          {STATS.map((s, i) => (
            <>
              <div key={i} class="stat-item">
                <span class="stat-num">{s.num}<em>{s.unit}</em></span>
                <span class="stat-label">{s.label}</span>
              </div>
              {i < STATS.length - 1 && <div class="stat-div" />}
            </>
          ))}
        </div>
      </section>

      {/* ===== 平台简介 ===== */}
      <section class="hp-intro">
        <div class="hp-wrap intro-wrap">
          <div class="intro-text">
            <h2>关于平台</h2>
            <p>
              智慧光伏金融服务一体化平台以光伏产业绿色转型为核心，依托全国碳市场、碳金融政策体系与数字化技术，
              整合碳配额质押、绿色债券、CCER交易等多元化金融工具，构建覆盖碳资产管理、融资支持、风险合规与智能决策的综合服务生态。
            </p>
            <p>
              平台聚焦双碳目标，面向光伏发电企业、金融机构与政策机构，提供从数据监测、产品匹配到项目落地的全链路金融服务，
              助力光伏企业实现碳资产价值最大化与低碳转型目标。
            </p>
            <div class="intro-nav">
              {['碳数据总览', '碳金融数据总览', '智能交互'].map((t, i) => {
                const names = ['CarbonDataOverview', 'CarbonFinanceData', 'AIInteraction'];
                return (
                  <span key={i} class="intro-link" onClick={() => router.push({ name: names[i] })}>
                    {t} →
                  </span>
                );
              })}
            </div>
          </div>
          <div class="intro-img">
            <img src={img('image1.png')} alt="平台简介" />
          </div>
        </div>
      </section>

      {/* ===== 核心服务 ===== */}
      <section class="hp-services">
        <div class="hp-wrap">
          <div class="sec-head">
            <h2>核心业务板块</h2>
            <p>四大专业板块，构建完整碳金融服务生态</p>
          </div>
          <div class="services-grid">
            {SERVICES.map((s) => (
              <div key={s.name} class="svc-card" onClick={() => router.push({ name: s.name })}>
                <div class="svc-img">
                  <img src={img(s.image)} alt={s.title} />
                  <div class="svc-img-overlay" />
                </div>
                <div class="svc-body">
                  <div class="svc-sub">{s.sub}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span class="svc-more">进入板块 →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 全宽插图 ===== */}
      <section class="hp-fullimg">
        <img src={img('image2.png')} alt="" />
        <div class="fullimg-overlay">
          <div class="hp-wrap">
            <h3>光伏产业 · 碳金融 · 数字化</h3>
            <p>以科技赋能绿色金融，推动光伏产业与碳市场深度融合，共建可持续发展新格局</p>
            <button onClick={() => router.push({ name: 'CarbonFinanceProjects' })}>
              查看示范项目
            </button>
          </div>
        </div>
      </section>

      {/* ===== 新闻 + 快捷入口 ===== */}
      <section class="hp-bottom">
        <div class="hp-wrap bottom-wrap">

          {/* 最新动态 */}
          <div class="news-panel">
            <h3>最新动态</h3>
            <div class="news-list">
              {NEWS.map((n, i) => (
                <div key={i} class="news-item">
                  <div class="news-top">
                    <span class="news-tag" style={{ color: TAG_COLOR[n.tag], background: TAG_COLOR[n.tag] + '15', borderColor: TAG_COLOR[n.tag] + '40' }}>
                      {n.tag}
                    </span>
                    <span class="news-date">{n.date}</span>
                  </div>
                  <p class="news-title">{n.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 数据驾驶舱 */}
          <div class="dash-panel">
            <h3>数据驾驶舱</h3>
            <div class="dash-list">
              <div class="dash-card" onClick={() => router.push({ name: 'CarbonDataOverview' })}>
                <img src={img('image4.png')} alt="" />
                <div class="dash-overlay">
                  <span class="dash-title">碳数据总览</span>
                  <span class="dash-desc">全国碳排放可视化分析</span>
                  <span class="dash-arrow">→</span>
                </div>
              </div>
              <div class="dash-card" onClick={() => router.push({ name: 'CarbonFinanceData' })}>
                <img src={img('image3.png')} alt="" />
                <div class="dash-overlay">
                  <span class="dash-title">碳金融数据总览</span>
                  <span class="dash-desc">碳市场交易实时监测</span>
                  <span class="dash-arrow">→</span>
                </div>
              </div>
              <div class="dash-card dash-ai" onClick={() => router.push({ name: 'AIInteraction' })}>
                <img src={img('image2.png')} alt="" />
                <div class="dash-overlay">
                  <span class="dash-title">智能交互</span>
                  <span class="dash-desc">AI 碳金融智能咨询</span>
                  <span class="dash-arrow">→</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <DigitalAssistant />
    </div>
  );
});
