import { defineComponent } from 'vue';
import './style.less';
import DigitalAssistant from '@/components/DigitalAssistant';

const img = (name: string) =>
  new URL(`../../assets/image/${name}`, import.meta.url).href;

const PRODUCTS = [
  {
    no: '01',
    title: '碳配额质押贷款',
    desc: '企业以持有的碳排放配额为质押，向金融机构申请融资贷款，高效盘活闲置碳资产，缓解短期资金压力。',
    tag: '质押融资',
  },
  {
    no: '02',
    title: '碳远期',
    desc: '约定未来特定时间、价格买卖碳排放权的合约，帮助企业实现长期碳管理目标，锁定交易成本。',
    tag: '衍生工具',
  },
  {
    no: '03',
    title: '碳基金',
    desc: '专注于投资碳减排项目或碳资产的基金产品，兼顾环保效益与稳健投资回报，适合长线配置。',
    tag: '投资产品',
  },
  {
    no: '04',
    title: '碳债券',
    desc: '募集资金用于低碳项目的债券，细分为绿色债券、碳中和债券等品类，享受政策优惠与信用背书。',
    tag: '债券融资',
  },
  {
    no: '05',
    title: '碳期货',
    desc: '以碳排放权为标的的期货合约，助力企业对冲碳价波动风险，锁定未来减排成本，稳定经营预期。',
    tag: '衍生工具',
  },
  {
    no: '06',
    title: '碳回购',
    desc: '企业将碳配额出售给金融机构并约定未来回购，实现短期资金融通，灵活调配碳资产流动性。',
    tag: '短期融资',
  },
  {
    no: '07',
    title: '自愿减排量（CCER）产品',
    desc: '企业通过自愿减排项目产生的碳信用，可用于履约抵消或市场化交易，拓宽碳资产变现渠道。',
    tag: '碳信用',
  },
  {
    no: '08',
    title: '碳保理',
    desc: '基于低碳项目应收账款的保理业务，帮助企业提前回笼资金，降低现金流压力，加速项目推进。',
    tag: '应收账款',
  },
  {
    no: '09',
    title: '碳保险',
    desc: '针对碳减排项目风险、碳价波动等设计的保险产品，为企业碳管理提供全方位风险保障。',
    tag: '风险保障',
  },
  {
    no: '10',
    title: '碳资产托管',
    desc: '金融机构为企业提供碳配额、CCER等资产的托管、运维及交易代理服务，专业高效，降低管理成本。',
    tag: '资产管理',
  },
  {
    no: '11',
    title: '碳衍生品期权',
    desc: '以碳期货、碳配额为标的的期权合约，为企业提供更灵活的风险对冲工具，精准管控碳价敞口。',
    tag: '衍生工具',
  },
  {
    no: '12',
    title: '低碳项目融资',
    desc: '针对光伏、风电、碳捕捉等低碳项目提供专项融资支持，覆盖项目全生命周期资金需求。',
    tag: '项目融资',
  },
];

export default defineComponent(() => {
  return () => (
    <div class="cfp-page">

      {/* ===== Banner ===== */}
      <section class="cfp-banner">
        <img src={img('image3.png')} alt="" class="banner-bg" />
        <div class="banner-overlay">
          <div class="cfp-wrap">
            <div class="banner-label">CARBON FINANCE PRODUCTS</div>
            <h1>碳金融赋能绿色发展</h1>
            <h2>全品类产品一站式呈现</h2>
            <p>聚焦双碳目标，提供多元化碳金融解决方案</p>
          </div>
        </div>
      </section>

      {/* ===== 数据统计 ===== */}
      <section class="cfp-stats">
        <div class="cfp-wrap stats-row">
          <div class="stat-item">
            <span class="stat-num">12</span>
            <span class="stat-label">核心产品类型</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-num">4</span>
            <span class="stat-label">业务方向覆盖</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-num">1.38<em>万亿</em></span>
            <span class="stat-label">碳减排贷款累计规模</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-num">8000<em>亿+</em></span>
            <span class="stat-label">绿色债券发行总量</span>
          </div>
        </div>
      </section>

      {/* ===== 简介 ===== */}
      <section class="cfp-intro">
        <div class="cfp-wrap intro-wrap">
          <div class="intro-text">
            <h3>关于碳金融产品</h3>
            <p>
              碳金融产品是以碳排放权为核心标的，融合融资、投资、衍生工具、风险保障等功能的金融创新体系。随着全国碳市场不断扩围与深化，碳金融产品已成为企业实现绿色转型、盘活碳资产的重要工具。
            </p>
            <p>
              平台聚合市场主流碳金融产品，覆盖质押贷款、碳债券、碳期货、CCER等全品类，依托专业团队为企业量身定制碳资产管理与融资方案，助力企业实现绿色发展与价值增长的双赢目标。
            </p>
          </div>
          <div class="intro-img">
            <img src={img('image1.png')} alt="碳金融" />
          </div>
        </div>
      </section>

      {/* ===== 产品展示 ===== */}
      <section class="cfp-products">
        <div class="cfp-wrap">
          <div class="sec-head">
            <h3>产品目录</h3>
            <p>12大核心碳金融产品，覆盖企业碳资产管理全周期融资需求</p>
          </div>

          <div class="products-grid">
            {PRODUCTS.map((p) => (
              <div key={p.no} class="product-card">
                <span class="pc-no">{p.no}</span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <span class="pc-tag">{p.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 全宽插图 ===== */}
      <section class="cfp-fullimg">
        <img src={img('image7.png')} alt="" />
        <div class="fullimg-overlay">
          <div class="cfp-wrap">
            <h3>专业碳金融服务团队</h3>
            <p>整合金融、法律、碳市场领域专业资源，为企业提供从方案设计到落地执行的全流程服务</p>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section class="cfp-cta">
        <div class="cfp-wrap cta-wrap">
          <div>
            <h3>立即申请碳金融产品</h3>
            <p>专业团队提供一对一碳金融解决方案咨询与定制服务</p>
          </div>
          <div class="cta-btns">
            <button class="btn-white">在线申请</button>
            <button class="btn-outline">产品咨询</button>
          </div>
        </div>
      </section>

      <DigitalAssistant />
    </div>
  );
});
