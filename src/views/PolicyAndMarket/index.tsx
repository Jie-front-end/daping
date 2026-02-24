import { defineComponent } from 'vue';
import './style.less';
import DigitalAssistant from '@/components/DigitalAssistant';

const img = (name: string) =>
  new URL(`../../assets/image/${name}`, import.meta.url).href;

const SECTIONS = [
  {
    id: 'photovoltaic',
    index: '一',
    title: '光伏产业相关政策',
    guide: '推动光伏产业市场化发展、扩大消纳渠道、完善绿电价值兑现机制，助力能源结构转型。',
    image: 'image2.png',
    imageLeft: false,
    policies: [
      {
        title: '《关于完善全国统一电力市场体系的实施意见》',
        meta: '国办发〔2026〕4号文',
        desc: '明确2030年市场化交易电量占比达70%，推动光伏电力主动交易，破解区域壁垒，完善绿电绿证制度。',
      },
      {
        title: '绿电绿证相关配套政策',
        meta: '配套细则',
        desc: '建立强制与自愿结合的绿证消费制度，推动绿证纳入碳排放核算，助力光伏绿色价值刚性兑现。',
      },
      {
        title: '分布式光伏入市支持政策',
        meta: '市场准入',
        desc: '明确分布式光伏两条准入通道，支持聚合交易和直接入市，公平承担系统调节成本，拓宽收益路径。',
      },
      {
        title: '光伏+储能协同政策',
        meta: '能源配套',
        desc: '推动光伏项目与储能深度协同，将"光伏+储能"作为市场化收益必要配置，支持参与辅助服务市场。',
      },
      {
        title: '光伏产业市场化转型政策',
        meta: '市场化改革',
        desc: '推动电力价格从行政指令定价向市场供需定价转变，引导光伏从业者提升运营与风险管控能力。',
      },
      {
        title: '光伏跨省跨区交易政策',
        meta: '区域互联',
        desc: '打通跨省跨区市场化交易渠道，实现电力市场主体"一地注册、全国共享"，优化光伏项目布局。',
      },
    ],
  },
  {
    id: 'carbon-asset',
    index: '二',
    title: '碳资产相关政策',
    guide: '完善碳资产管理制度，扩大碳市场覆盖范围，盘活碳资产价值，助力碳资产市场化流通。',
    image: 'image4.png',
    imageLeft: true,
    policies: [
      {
        title: '《关于推进绿色低碳转型加强全国碳市场建设的意见》',
        meta: '2025年8月',
        desc: '中央层面专项支持碳市场发展，提出2027年碳市场基本覆盖工业主要排放行业，完善碳资产配置机制。',
      },
      {
        title: '国家核证自愿减排机制（CCER）重启政策',
        meta: '2024年重启',
        desc: '鼓励社会自主减排，推动CCER碳信用纳入碳市场交易，丰富碳资产类型，活跃减排市场。',
      },
      {
        title: '碳资产抵质押融资支持政策',
        meta: '金融支持',
        desc: '规范碳资产抵质押流程，推广湘林碳票抵质押等模式，将闲置碳资产转化为融资资金，盘活碳资产价值。',
      },
      {
        title: '碳资产登记与管理政策',
        meta: '登记管理',
        desc: '建立统一的碳资产登记管理制度，明确碳配额、CCER等碳资产的核算、登记、流转规范，保障市场有序。',
      },
      {
        title: '碳市场扩围政策',
        meta: '2025年扩围',
        desc: '碳市场扩围至发电、钢铁、水泥、铝冶炼四大行业，覆盖80亿吨碳排放，扩大碳资产规模。',
      },
      {
        title: '碳资产处置相关政策',
        meta: '流动性提升',
        desc: '完善碳资产处置机制，破解碳质押资产处置难题，规范碳资产交易流程，提升碳资产流动性。',
      },
    ],
  },
  {
    id: 'carbon-finance',
    index: '三',
    title: '碳金融相关政策',
    guide: '以服务实体经济为核心，丰富碳金融产品，规范碳金融活动，助力绿色低碳转型资金需求。',
    image: 'image5.png',
    imageLeft: false,
    policies: [
      {
        title: '碳金融发展整体部署政策',
        meta: '2025年8月',
        desc: '中央层面部署碳金融发展，重点推进碳市场融资工具，稳妥引导金融机构参与碳市场交易，不急于推出碳期货。',
      },
      {
        title: '碳减排支持工具政策',
        meta: '货币政策工具',
        desc: '截至2025年二季度，碳减排支持工具累计引导发放碳减排贷款超1.38万亿元，降低绿色融资成本。',
      },
      {
        title: '碳金融产品规范政策',
        meta: '产品监管',
        desc: '建立完善碳质押、碳回购等政策制度，规范碳债券、碳基金等产品发展，杜绝"PPT产品"，提升融资实效。',
      },
      {
        title: '金融机构参与碳市场相关政策',
        meta: '市场准入',
        desc: '允许券商以自营资金参与碳市场交易，逐步扩大交易主体范围，推动金融机构深度参与碳市场建设。',
      },
      {
        title: '绿色债券相关支持政策',
        meta: '债券市场',
        desc: '支持发行碳中和债券，截至2024年末累计发行超8000亿元，助力低碳项目融资，推动绿色金融高质量发展。',
      },
      {
        title: '碳金融风险防控政策',
        meta: '风险管理',
        desc: '参考国际经验，建立碳金融风险防控机制，规范碳金融活动流程，保障碳金融市场健康有序发展。',
      },
    ],
  },
];

export default defineComponent(() => () => (
  <div class="pm-page">

    {/* ===== Banner ===== */}
    <section class="pm-banner">
      <img src={img('image5.png')} alt="" class="banner-bg" />
      <div class="banner-overlay">
        <div class="pm-wrap">
          <div class="banner-label">POLICY & MARKET</div>
          <h1>绿色低碳政策赋能</h1>
          <h2>光伏与碳领域协同发展</h2>
          <p>聚焦双碳目标，整合光伏、碳资产、碳金融全领域政策，助力产业转型</p>
        </div>
      </div>
    </section>

    {/* ===== 统计 ===== */}
    <section class="pm-stats">
      <div class="pm-wrap stats-row">
        <div class="stat-item"><span class="sn">18</span><span class="sl">核心政策条目</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">3</span><span class="sl">政策领域</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">2026<em>年</em></span><span class="sl">政策整理截止时间</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">80<em>亿吨</em></span><span class="sl">碳市场年覆盖排放量</span></div>
      </div>
    </section>

    {/* ===== 三大板块 ===== */}
    {SECTIONS.map((sec) => (
      <section key={sec.id} id={sec.id} class="pm-section">
        <div class="pm-wrap">
          {/* 板块标题 */}
          <div class="sec-title-row">
            <span class="sec-index">{sec.index}</span>
            <div>
              <h3>{sec.title}</h3>
              <p class="sec-guide">{sec.guide}</p>
            </div>
          </div>

          {/* 图片 + 政策网格 */}
          <div class={`sec-body ${sec.imageLeft ? 'image-left' : 'image-right'}`}>
            <div class="sec-img">
              <img src={img(sec.image)} alt={sec.title} />
            </div>
            <div class="policy-grid">
              {sec.policies.map((p, i) => (
                <div key={i} class="policy-card">
                  <div class="pc-top">
                    <span class="pc-no">{String(i + 1).padStart(2, '0')}</span>
                    <span class="pc-meta">{p.meta}</span>
                  </div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    ))}

    {/* ===== 底部说明 ===== */}
    <section class="pm-footer-note">
      <div class="pm-wrap">
        <div class="note-bar">
          <span class="note-dot" />
          <p>
            本页面政策均整理自最新官方发布文件（截至2026年2月），涵盖光伏产业、碳资产、碳金融核心政策，
            仅供参考，具体实施细则以官方最新通知为准。
          </p>
        </div>
      </div>
    </section>

    <DigitalAssistant />
  </div>
));
