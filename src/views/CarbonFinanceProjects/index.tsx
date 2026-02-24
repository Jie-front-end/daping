import { defineComponent } from 'vue';
import './style.less';
import DigitalAssistant from '@/components/DigitalAssistant';

const img = (name: string) =>
  new URL(`../../assets/image/${name}`, import.meta.url).href;

const PROJECTS = [
  {
    image: 'image1.png',
    name: '甘肃河西走廊百万千瓦光伏基地',
    type: '光伏融资',
    location: '甘肃省张掖市',
    scale: '100万千瓦',
    amount: '42亿元',
    reduction: '120万吨/年',
    status: '建设中',
    statusLevel: 'blue',
    desc: '依托河西走廊丰富光照资源，构建大型集中式光伏电站，配套开发CCER项目，实现光伏发电与碳金融协同增值。',
  },
  {
    image: 'image5.png',
    name: '宁夏腾格里沙漠光伏碳汇综合项目',
    type: 'CCER开发',
    location: '宁夏中卫市',
    scale: '60万千瓦',
    amount: '25亿元',
    reduction: '75万吨/年',
    status: '运营中',
    statusLevel: 'green',
    desc: '结合沙漠治理与光伏开发，通过CCER机制将减排量转化为碳信用，探索光伏+生态修复的复合型碳金融模式。',
  },
  {
    image: 'image6.png',
    name: '青海共和光伏产业园绿色ABS',
    type: '绿色ABS',
    location: '青海省海南州',
    scale: '80万千瓦',
    amount: '18亿元',
    reduction: '95万吨/年',
    status: '运营中',
    statusLevel: 'green',
    desc: '将光伏电站未来收益权打包为绿色ABS产品，募集社会资本参与清洁能源建设，创新绿色金融资产证券化路径。',
  },
  {
    image: 'image2.png',
    name: '新疆吐哈盆地光伏碳中和债',
    type: '碳中和债',
    location: '新疆维吾尔自治区',
    scale: '150万千瓦',
    amount: '60亿元',
    reduction: '180万吨/年',
    status: '募集中',
    statusLevel: 'orange',
    desc: '面向大型光伏项目发行碳中和专项债券，募集资金全部用于低碳项目建设，享受绿色债券政策利率优惠。',
  },
  {
    image: 'image7.png',
    name: '内蒙古鄂尔多斯光储一体化项目',
    type: '光伏融资',
    location: '内蒙古鄂尔多斯',
    scale: '200万千瓦',
    amount: '85亿元',
    reduction: '240万吨/年',
    status: '建设中',
    statusLevel: 'blue',
    desc: '融合光伏与储能系统，通过碳配额质押与绿色信贷组合融资，打造西北地区规模最大的光储协同碳金融示范基地。',
  },
  {
    image: 'image8.png',
    name: '山东沿海渔光互补碳金融项目',
    type: 'CCER开发',
    location: '山东省威海市',
    scale: '30万千瓦',
    amount: '12亿元',
    reduction: '35万吨/年',
    status: '运营中',
    statusLevel: 'green',
    desc: '在海岸渔业养殖区域布设光伏板，实现渔业与发电双重收益，并通过CCER机制实现碳信用额外变现，探索海洋碳汇路径。',
  },
];

const STATUS: Record<string, { label: string; color: string; bg: string }> = {
  green:  { label: '运营中', color: '#15803d', bg: '#dcfce7' },
  blue:   { label: '建设中', color: '#1d4ed8', bg: '#dbeafe' },
  orange: { label: '募集中', color: '#d97706', bg: '#fef3c7' },
};

export default defineComponent(() => () => (
  <div class="proj-page">

    {/* ===== Banner ===== */}
    <section class="proj-banner">
      <img src={img('image6.png')} alt="" class="banner-bg" />
      <div class="banner-overlay">
        <div class="proj-wrap">
          <div class="banner-label">DEMONSTRATION PROJECTS</div>
          <h1>碳金融示范项目</h1>
          <h2>六大项目入库 · 多元模式可复制</h2>
          <p>精选全国优质碳金融示范案例，覆盖光伏融资、CCER开发、绿色ABS、碳中和债等多种模式</p>
        </div>
      </div>
    </section>

    {/* ===== 统计 ===== */}
    <section class="proj-stats">
      <div class="proj-wrap stats-row">
        <div class="stat-item"><span class="sn">6</span><span class="sl">入库示范项目</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">242<em>亿元</em></span><span class="sl">融资规模合计</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">620<em>万千瓦</em></span><span class="sl">装机容量合计</span></div>
        <div class="stat-div" />
        <div class="stat-item"><span class="sn">745<em>万吨</em></span><span class="sl">年减碳量合计</span></div>
      </div>
    </section>

    {/* ===== 项目介绍（交错布局） ===== */}
    <section class="proj-intro">
      <div class="proj-wrap intro-wrap">
        <div class="intro-text">
          <h3>关于示范项目</h3>
          <p>
            碳金融示范项目库精选覆盖光伏发电、储能、沙漠治理、海洋碳汇等多场景的典型案例，
            涵盖CCER开发、绿色ABS、碳中和债、碳配额质押等主流碳金融工具的实际应用，
            为光伏行业提供可参考、可复制的绿色金融解决方案。
          </p>
          <p>
            每个入库项目均经过专业团队的尽调与评估，确保项目合规性、减排可核算性与融资结构合理性，
            为金融机构、投资者及政策制定者提供高质量的参考样本。
          </p>
        </div>
        <div class="intro-img">
          <img src={img('image5.png')} alt="示范项目" />
        </div>
      </div>
    </section>

    {/* ===== 项目卡片网格 ===== */}
    <section class="proj-list">
      <div class="proj-wrap">
        <div class="sec-head">
          <h3>项目列表</h3>
          <p>6个入库示范项目全览</p>
        </div>
        <div class="cards-grid">
          {PROJECTS.map((p, i) => {
            const st = STATUS[p.statusLevel];
            return (
              <div key={i} class="proj-card">
                <div class="pc-img">
                  <img src={img(p.image)} alt={p.name} />
                  <span class="pc-status" style={{ background: st.bg, color: st.color }}>
                    {st.label}
                  </span>
                </div>
                <div class="pc-body">
                  <div class="pc-meta">
                    <span class="pc-type">{p.type}</span>
                    <span class="pc-loc">{p.location}</span>
                  </div>
                  <h4>{p.name}</h4>
                  <p>{p.desc}</p>
                  <div class="pc-data">
                    <div class="pd-item"><label>装机规模</label><span>{p.scale}</span></div>
                    <div class="pd-item"><label>融资金额</label><span>{p.amount}</span></div>
                    <div class="pd-item"><label>年减碳量</label><span>{p.reduction}</span></div>
                  </div>
                  <div class="pc-more">查看详情 →</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* ===== 底部全宽 ===== */}
    <section class="proj-bottom">
      <img src={img('image4.png')} alt="" class="bottom-img" />
      <div class="bottom-overlay">
        <div class="proj-wrap">
          <h3>申报碳金融示范项目</h3>
          <p>如您的光伏项目具有创新性碳金融应用，欢迎申报入库，与全国光伏行业共享示范经验</p>
          <button>立即申报</button>
        </div>
      </div>
    </section>

    <DigitalAssistant />
  </div>
));
