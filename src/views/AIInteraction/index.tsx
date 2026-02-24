import { defineComponent, ref, nextTick } from 'vue';
import './style.less';
import DigitalAssistant from '@/components/DigitalAssistant';

// ─── 推荐问题 & 预设回答 ────────────────────────────────────
// 每条包含：问题标题 / AI 回复 / 是否携带反诈提示
const SUGGESTED: { q: string; a: string; antifraud?: string }[] = [
  {
    q: '光伏项目如何申请绿色信贷？',
    a: `申请光伏项目绿色信贷一般需要以下步骤：\n\n` +
      `① 项目立项：取得发改委或能源局的光伏项目备案文件。\n` +
      `② 资料准备：提交项目可研报告、环评批复、土地使用证明及企业财务报表。\n` +
      `③ 银行评审：我行将对项目碳减排效益、经营主体资质及还款能力进行综合评估。\n` +
      `④ 放款：审批通过后签订贷款合同，资金专项用于光伏建设，实行全流程监管。\n\n` +
      `目前我行光伏绿色信贷执行 LPR-15BP 优惠利率，最高贷款额度可达项目总投资的 80%。如需了解详细流程，请联系我行绿色金融部。`,
    antifraud: '⚠️ 温馨提示：仅通过银行官方渠道申请贷款，请勿轻信声称"无需审批、快速放款"的第三方平台，谨防贷款诈骗。',
  },
  {
    q: '碳配额质押融资的流程是什么？',
    a: `碳配额质押融资标准流程如下：\n\n` +
      `① 开户：在全国碳市场注册登记系统开立账户，完成碳配额登记。\n` +
      `② 评估：由我行认可的第三方机构对碳配额价值进行评估，核定质押额度。\n` +
      `③ 质押登记：在全国碳市场注册登记系统办理质押登记手续，冻结相应配额。\n` +
      `④ 授信放款：评估通过后，签订质押贷款合同，资金 T+1 日到账。\n` +
      `⑤ 解押：贷款还清后，解除质押登记，配额恢复自由交易状态。\n\n` +
      `当前碳配额质押融资利率约为 LPR+20BP，单笔最高授信规模 5000 万元。`,
    antifraud: '⚠️ 风险提示：碳资产质押贷款须通过银行官方渠道办理，非法中介以"碳配额变现"为名收取服务费属于诈骗行为，请务必警惕。',
  },
  {
    q: '如何计算CCER项目的减排量？',
    a: `CCER（中国核证自愿减排量）项目减排量核算遵循以下方法学步骤：\n\n` +
      `① 确定方法学：根据项目类型（光伏、风电、沼气等）选择适用的 CCER 方法学（如 CM-001-V02 可再生能源方法学）。\n` +
      `② 基准线排放：测算在无项目情况下的电网排放因子，乘以项目发电量得到基准线排放量。\n` +
      `③ 项目排放：统计项目运营产生的直接和间接排放（施工、设备损耗等）。\n` +
      `④ 减排量 = 基准线排放量 − 项目排放量 − 泄漏量。\n\n` +
      `以 10MW 光伏电站为例，年发电量约 1200 万 kWh，按华东电网排放因子 0.7035 kgCO₂/kWh 计算，年减排量约 8442 吨 CO₂e。`,
  },
  {
    q: '当前碳市场行情如何？',
    a: `截至最新数据（2025年底）：\n\n` +
      `• 全国碳市场配额（CEA）最新成交价：约 105 元/吨，较年初上涨 28%。\n` +
      `• CCER 价格：约 70.76 元/吨，挂牌价较活跃。\n` +
      `• 年度成交量：全国碳市场累计成交超 4.9 亿吨，成交额超 292 亿元。\n` +
      `• 政策面：第三个履约周期扩容进行中，电解铝、钢铁、水泥等行业拟纳入，市场活跃度预计进一步提升。\n\n` +
      `建议关注全国碳市场官方平台及生态环境部政策动态，以便及时把握交易窗口。`,
  },
  {
    q: '碳中和债券的发行条件有哪些？',
    a: `碳中和债券属于绿色债券的子品种，发行须满足以下条件：\n\n` +
      `① 募集资金：100% 用于清洁能源、节能环保、碳减排等绿色项目。\n` +
      `② 环境效益披露：须明确披露项目预期减排量、节能量等量化环境指标。\n` +
      `③ 第三方认证：须取得具备资质的第三方机构出具的绿色认证报告。\n` +
      `④ 发行主体：须具备 AA 及以上主体评级（公司债）或通过银行间市场注册。\n` +
      `⑤ 存续期管理：设立募集资金专项账户，并定期披露资金使用及环境效益报告。\n\n` +
      `目前碳中和债券发行利率普遍低于同期限普通债券 10~30BP，对优质光伏、风电类企业融资优势明显。`,
  },
  {
    q: '企业如何制定碳资产管理策略？',
    a: `企业碳资产管理策略建议从以下四个维度构建：\n\n` +
      `【摸底盘】建立碳排放核算体系，明确控排范围、盘查边界，委托第三方开展年度碳盘查并取得认证报告。\n\n` +
      `【降排放】结合生产工艺升级方向，优先推进光伏自发自用、余热回收、节能设备替换等低成本减排措施。\n\n` +
      `【用资产】将富余碳配额或 CCER 通过我行碳资产质押产品盘活，将"沉睡资产"转化为低成本流动资金。\n\n` +
      `【防风险】提前了解下一履约周期配额分配规则，避免配额缺口，同时关注 CCER 方法学更新，锁定优质减排项目。\n\n` +
      `我行绿色金融部可为企业提供"碳资产管理 + 绿色融资"一站式服务，欢迎预约咨询。`,
  },
];

// 触发反诈提示的关键词（只要输入包含这些词就主动提示）
const ANTIFRAUD_KEYWORDS = ['融资', '贷款', '申请', '质押', '授信', '放款', '借款'];

// 兜底回复（非推荐问题时委婉拒绝）
const FALLBACK = (q: string) =>
  `感谢您的提问。\n\n您咨询的"${q}"暂不在本智能助手当前服务范围内。\n\n` +
  `目前本助手专注于以下领域的企业服务：\n` +
  `• 光伏绿色信贷申请指引\n• 碳配额/CCER 质押融资\n• CCER 减排量核算\n• 碳市场行情解读\n• 碳中和债券发行条件\n• 企业碳资产管理策略\n\n` +
  `如有以上方面的问题，欢迎点击右侧推荐问题或重新描述您的需求，我们将第一时间为您解答。`;

interface Message {
  role: 'user' | 'ai';
  content: string;
  antifraud?: string;
}

export default defineComponent(() => {
  const messages = ref<Message[]>([
    {
      role: 'ai',
      content:
        '您好！我是智慧碳金融服务平台数字人助手，7×24 小时为您提供专业的碳金融、绿色信贷及光伏产业金融服务。\n\n' +
        '请直接点击右侧推荐问题，或输入您的问题开始咨询。',
    },
  ]);
  const inputText = ref('');
  const messagesRef = ref<HTMLDivElement>();

  const scrollToBottom = () => {
    nextTick(() => {
      if (messagesRef.value) {
        messagesRef.value.scrollTop = messagesRef.value.scrollHeight;
      }
    });
  };

  const sendMessage = (text?: string) => {
    const content = (text || inputText.value).trim();
    if (!content) return;
    inputText.value = '';

    messages.value.push({ role: 'user', content });
    scrollToBottom();

    // 判断是否命中推荐问题
    const hit = SUGGESTED.find((s) => s.q === content);

    // 判断是否需要触发反诈提示
    const needAntifraud =
      hit?.antifraud ||
      (ANTIFRAUD_KEYWORDS.some((kw) => content.includes(kw)) && !hit
        ? '⚠️ 风险提示：请务必通过银行官方渠道办理碳资产质押贷款，谨防以"碳金融"为名的虚假融资平台诈骗。'
        : undefined);

    setTimeout(() => {
      messages.value.push({
        role: 'ai',
        content: hit ? hit.a : FALLBACK(content),
        antifraud: needAntifraud,
      });
      scrollToBottom();
    }, 600);
  };

  const renderLines = (text: string) =>
    text.split('\n').map((line, j, arr) => (
      <span key={j}>
        {line}
        {j < arr.length - 1 ? <br /> : null}
      </span>
    ));

  return () => (
    <div class="light-page ai-page">
      <div class="page-header">
        <div class="page-header-inner">
          <div class="page-tag">AI INTERACTION</div>
          <h1>数字人智能交互</h1>
          <p>7×24 小时企业专属碳金融顾问，降低交互成本，提升服务效率</p>
        </div>
      </div>

      <div class="ai-body">
        {/* ── 聊天区 ── */}
        <div class="chat-area">
          <div class="chat-messages" ref={messagesRef}>
            {messages.value.map((msg, i) => (
              <div key={i} class={`chat-bubble ${msg.role}`}>
                <span class="bubble-avatar">
                  {msg.role === 'ai' ? '🤖' : '👤'}
                </span>
                <div class="bubble-content-wrap">
                  <div class="bubble-content">{renderLines(msg.content)}</div>
                  {msg.antifraud && (
                    <div class="bubble-antifraud">{msg.antifraud}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div class="chat-input-area">
            <input
              class="chat-input"
              placeholder="输入问题，按 Enter 发送..."
              value={inputText.value}
              onInput={(e) => { inputText.value = (e.target as HTMLInputElement).value; }}
              onKeydown={(e) => { if (e.key === 'Enter') sendMessage(); }}
            />
            <button class="send-btn" onClick={() => sendMessage()}>发 送</button>
          </div>
        </div>

        {/* ── 右侧面板 ── */}
        <div class="suggest-panel">
          <div class="panel-title">💡 推荐提问</div>
          <div class="suggest-list">
            {SUGGESTED.map((s, i) => (
              <div key={i} class="suggest-item" onClick={() => sendMessage(s.q)}>
                <span class="si-icon">→</span>
                <span>{s.q}</span>
              </div>
            ))}
          </div>

          <div class="ai-features">
            <div class="panel-title" style="margin-top: 24px;">🛡 服务承诺</div>
            {[
              { icon: '⏰', text: '7×24 小时不间断服务' },
              { icon: '🏦', text: '碳金融产品专业解答' },
              { icon: '⚠️', text: '主动反诈风险提醒' },
              { icon: '📈', text: '帮助企业提升经营效率' },
              { icon: '🔒', text: '企业信息安全保障' },
            ].map((f, i) => (
              <div key={i} class="feat-item">
                <span>{f.icon}</span>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <DigitalAssistant />
    </div>
  );
});
