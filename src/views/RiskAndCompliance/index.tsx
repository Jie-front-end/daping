import { defineComponent } from 'vue';
import './style.less';
import DigitalAssistant from '@/components/DigitalAssistant';

const img = (name: string) =>
  new URL(`../../assets/image/${name}`, import.meta.url).href;

const LEVEL_MAP: Record<string, { label: string; color: string; pct: number }> = {
  高: { label: '高风险', color: '#dc2626', pct: 85 },
  中: { label: '中风险', color: '#ea580c', pct: 55 },
  低: { label: '低风险', color: '#ca8a04', pct: 30 },
};

const SECTIONS = [
  {
    id: 'policy',
    index: '一',
    title: '政策合规风险',
    guide: '识别碳领域政策变动、执行差异及合规疏漏带来的风险，明确政策合规核心要点，规避违规处罚。',
    image: 'image6.png',
    imageLeft: true,
    accentColor: '#d97706',
    risks: [
      { title: '政策变动风险', desc: '碳市场政策、减排要求、核算标准等动态调整，企业未及时跟进，易导致合规操作滞后、违规履约。', level: '中' },
      { title: '地方执行差异风险', desc: '全国统一政策下，各地区执行细则存在差异，企业跨区域经营易出现合规衔接疏漏。', level: '中' },
      { title: '政策解读偏差风险', desc: '对碳相关政策理解不透彻、解读偏差，导致企业经营行为不符合政策要求，面临处罚风险。', level: '中' },
      { title: '合规备案疏漏风险', desc: '碳配额登记、CCER项目备案、减排数据申报等流程不规范、材料不完整，导致合规备案失败或违规。', level: '高' },
      { title: '政策配套不完善风险', desc: '部分碳领域政策配套细则未及时出台，企业合规操作缺乏明确指引，易陷入合规模糊地带。', level: '低' },
    ],
  },
  {
    id: 'carbon',
    index: '二',
    title: '碳合规风险',
    guide: '聚焦企业碳核算、履约、碳资产管控等环节的合规风险，助力企业规范碳管理，规避履约处罚。',
    image: 'image8.png',
    imageLeft: false,
    accentColor: '#059669',
    risks: [
      { title: '碳核算不准确风险', desc: '碳排放数据统计、核算方法不规范，数据失真或遗漏，导致碳配额核算偏差，影响履约合规。', level: '高' },
      { title: '碳履约不足风险', desc: '未按时足额清缴碳配额，或用于履约的CCER等碳资产不符合要求，面临罚款、限产等处罚。', level: '高' },
      { title: '碳资产管控风险', desc: '碳配额、CCER等碳资产登记、保管、流转不规范，出现资产流失、违规交易等问题。', level: '高' },
      { title: '减排目标未达成风险', desc: '未按政策要求完成阶段性减排目标，面临政策处罚、碳配额缩减等风险，影响企业正常经营。', level: '中' },
      { title: '碳信息披露违规风险', desc: '未按要求披露碳排放数据、碳管理情况等信息，或披露信息不真实，影响企业信用及合规评级。', level: '中' },
    ],
  },
  {
    id: 'financing',
    index: '三',
    title: '融资风险',
    guide: '识别碳领域融资过程中的各类风险，包括融资渠道、成本、质押等环节，助力企业规避融资损失。',
    image: 'image4.png',
    imageLeft: true,
    accentColor: '#1d4ed8',
    risks: [
      { title: '融资渠道狭窄风险', desc: '低碳项目融资渠道集中，依赖银行贷款，股权融资、债券融资等渠道利用率低，易出现资金缺口。', level: '中' },
      { title: '融资成本偏高风险', desc: '低碳项目投资周期长、回报见效慢，金融机构风险溢价高，导致企业融资成本上升，现金流压力增大。', level: '中' },
      { title: '碳资产质押风险', desc: '碳配额、CCER等质押物价值受碳价波动影响大，若碳价下跌，可能导致质押物贬值、融资违约。', level: '高' },
      { title: '融资用途违规风险', desc: '低碳项目融资资金未按约定用于碳减排、绿色转型等相关领域，面临资金追回、违规处罚风险。', level: '高' },
      { title: '融资违约风险', desc: '低碳项目收益不及预期，企业还款能力下降，易出现融资违约，影响企业信用及后续融资。', level: '高' },
    ],
  },
];

export default defineComponent(() => () => (
  <div class="rc-page">

    {/* ===== Banner ===== */}
    <section class="rc-banner">
      <img src={img('image1.png')} alt="" class="banner-bg" />
      <div class="banner-overlay">
        <div class="rc-wrap">
          <div class="banner-label">RISK & COMPLIANCE</div>
          <h1>聚焦碳领域风险</h1>
          <h2>筑牢合规与融资防线</h2>
          <p>精准识别碳合规、融资、政策合规核心风险，助力企业绿色转型稳步推进</p>
        </div>
      </div>
    </section>

    {/* ===== 统计 ===== */}
    <section class="rc-stats">
      <div class="rc-wrap stats-row">
        <div class="stat-item"><span class="sn">3</span><span class="sl">风险维度</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">15</span><span class="sl">核心风险点</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">全链路</span><span class="sl">风控覆盖</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">动态</span><span class="sl">政策跟踪更新</span></div>
      </div>
    </section>

    {/* ===== 风险板块 ===== */}
    {SECTIONS.map((sec) => (
      <section key={sec.id} id={sec.id} class="rc-section">
        <div class="rc-wrap">
          {/* 标题行 */}
          <div class="sec-title-row" style={{ '--accent': sec.accentColor } as any}>
            <span class="sec-index">{sec.index}</span>
            <div>
              <h3>{sec.title}</h3>
              <p class="sec-guide">{sec.guide}</p>
            </div>
          </div>

          {/* 图片 + 卡片 */}
          <div class={`sec-body ${sec.imageLeft ? 'img-left' : 'img-right'}`}>
            <div class="sec-img">
              <img src={img(sec.image)} alt={sec.title} />
            </div>
            <div class="risk-list">
              {sec.risks.map((r, i) => {
                const lv = LEVEL_MAP[r.level];
                return (
                  <div key={i} class="risk-card">
                    <div class="rc-header">
                      <div class="rc-left">
                        <span class="rc-no" style={{ color: sec.accentColor }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h4>{r.title}</h4>
                      </div>
                      <span class="rc-level" style={{ color: lv.color }}>{lv.label}</span>
                    </div>
                    <p>{r.desc}</p>
                    <div class="rc-bar">
                      <div class="rcb-track">
                        <div class="rcb-fill" style={{ width: `${lv.pct}%`, background: lv.color }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    ))}

    {/* ===== 全宽图 + 提示 ===== */}
    <section class="rc-bottom">
      <img src={img('image3.png')} alt="" class="bottom-img" />
      <div class="bottom-overlay">
        <div class="rc-wrap">
          <h3>风险防控核心提示</h3>
          <p>
            企业需建立碳领域风险常态化排查机制，及时跟进政策更新、规范碳管理流程、
            优化融资结构，精准规避各类风险，确保绿色转型稳健推进。
          </p>
        </div>
      </div>
    </section>

    <DigitalAssistant />
  </div>
));
