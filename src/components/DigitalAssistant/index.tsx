import { defineComponent, ref, onMounted, onBeforeUnmount } from 'vue';
import keaiImg from '@/assets/image/keai.jpg';
import './style.less';

// ─── 预设问答库 ────────────────────────────────────────────
// 每条包含：触发关键词数组 / 语音播报文本 / 对话框显示文本
const QA_LIST: { keys: string[]; answer: string; display: string }[] = [
  {
    keys: ['绿色信贷', '光伏贷款', '信贷', '贷款申请', '怎么申请'],
    answer: '您好！申请光伏绿色信贷需要准备项目备案文件、环评批复和企业财务报表，我行执行LPR减15个基点的优惠利率，最高可贷项目总投资的80%。如需详细了解，请联系我行绿色金融部。',
    display: '申请光伏绿色信贷需准备项目备案、环评批复和财务报表。\n我行执行 LPR-15BP 优惠利率，最高可贷总投资的 80%。\n欢迎联系我行绿色金融部！',
  },
  {
    keys: ['碳配额', '质押', '质押融资', '碳资产'],
    answer: '您好！碳配额质押融资需要先在全国碳市场注册登记系统开户，由第三方评估配额价值后办理质押登记，资金T加1日到账。当前利率约为LPR加20个基点，单笔最高授信5000万元。',
    display: '碳配额质押融资流程：\n① 全国碳市场开户\n② 第三方评估配额价值\n③ 质押登记，T+1 放款\n利率 LPR+20BP，最高 5000 万元。',
  },
  {
    keys: ['CCER', '减排量', '核证', '自愿减排'],
    answer: '您好！CCER即中国核证自愿减排量，光伏电站年减排量按照发电量乘以电网排放因子计算。以10兆瓦电站为例，年减排约8442吨二氧化碳当量，当前市场价格约70元每吨。',
    display: 'CCER 减排量 = 发电量 × 电网排放因子\n10MW 光伏电站年减排约 8442 吨 CO₂e\n当前市价约 70.76 元/吨',
  },
  {
    keys: ['碳市场', '行情', '价格', '配额价'],
    answer: '您好！当前全国碳市场配额最新成交价约105元每吨，较年初上涨28%。CCER挂牌价约70元每吨，年度成交额超292亿元。建议关注全国碳市场官方平台获取实时行情。',
    display: '📊 最新碳市场行情：\n• 碳配额（CEA）：约 105 元/吨，↑28%\n• CCER：约 70.76 元/吨\n• 年成交额：超 292 亿元',
  },
  {
    keys: ['碳中和', '债券', '绿色债券'],
    answer: '您好！碳中和债券要求募集资金100%用于绿色项目，需取得第三方绿色认证，发行主体需AA级以上评级。发行利率普遍低于同期限普通债券10到30个基点，对优质光伏企业融资优势明显。',
    display: '碳中和债券发行条件：\n✓ 资金100%用于绿色项目\n✓ 取得第三方绿色认证\n✓ 主体评级 AA 及以上\n利率比普通债低 10~30BP',
  },
  {
    keys: ['风险', '合规', '管理', '碳管理'],
    answer: '您好！企业碳资产管理建议分四步走：第一，开展年度碳盘查摸清底数；第二，推进光伏自发自用等低成本减排；第三，将富余配额通过我行产品盘活；第四，提前了解履约规则规避缺口风险。我行可提供一站式服务。',
    display: '企业碳资产管理四步法：\n① 年度碳盘查，摸清底数\n② 光伏自用，低成本减排\n③ 富余配额质押，盘活资金\n④ 提前规划，规避履约缺口',
  },
  {
    keys: ['你好', '您好', '在吗', '帮助', '服务'],
    answer: '您好！我是智慧碳金融平台的数字人助手，7乘24小时为您提供碳金融、绿色信贷和光伏产业金融服务。请问您有什么需要了解的？',
    display: '您好！我是智慧碳金融平台数字人助手 😊\n7×24 小时为您服务！\n可以咨询：绿色信贷、碳配额质押、\nCCER 减排量、碳市场行情等。',
  },
];

// 反诈关键词
const ANTIFRAUD_KEYS = ['融资', '贷款', '申请', '质押'];

const FALLBACK_ANSWER = '您好！您的问题暂不在我的服务范围内。我目前专注于碳金融、绿色信贷和光伏产业金融服务，请尝试询问相关问题，或联系客服获得帮助。';
const FALLBACK_DISPLAY = '该问题暂不在服务范围内 😅\n\n可以问我：\n• 光伏绿色信贷申请\n• 碳配额质押融资\n• CCER 减排量核算\n• 碳市场行情';

// 语音合成工具（卡通音色：高音调 + 优先选女声/儿童声）
function speak(text: string) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = 1.1;   // 语速略快，活泼感
  utter.pitch = 1.8;   // 高音调，卡通感（0~2，默认1）

  // 优先选 Microsoft Xiaoxiao（微软小晓，童声女声）
  // 其次选任意中文女声
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v =>
    /xiaoxiao|xiaoyi|xiaomo|huihui/i.test(v.name)
  ) || voices.find(v =>
    v.lang.startsWith('zh') && /female|woman|girl|yunxi/i.test(v.name)
  ) || voices.find(v =>
    v.lang.startsWith('zh')
  );
  if (preferred) utter.voice = preferred;

  window.speechSynthesis.speak(utter);
}

// 匹配问答
function matchQA(input: string): { answer: string; display: string; antifraud: boolean } {
  const trimmed = input.trim();
  for (const qa of QA_LIST) {
    if (qa.keys.some(k => trimmed.includes(k))) {
      return {
        answer: qa.answer,
        display: qa.display,
        antifraud: ANTIFRAUD_KEYS.some(k => trimmed.includes(k)),
      };
    }
  }
  return {
    answer: FALLBACK_ANSWER,
    display: FALLBACK_DISPLAY,
    antifraud: false,
  };
}

export default defineComponent({
  name: 'DigitalAssistant',
  setup() {
    const open = ref(false);          // 对话框是否展开
    const listening = ref(false);     // 是否正在监听语音
    const speaking = ref(false);      // AI 是否正在说话
    const transcript = ref('');       // 识别到的文字
    const reply = ref('');            // AI 文字回复
    const antifraud = ref('');        // 反诈提示
    const shaking = ref(false);       // 头像抖动动画
    const recognition = ref<any>(null);

    // 预加载语音列表（Chrome 需要触发一次才能获取完整列表）
    onMounted(() => {
      if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.getVoices(); // 触发缓存
        };
      }
    });

    // 初始化语音识别
    onMounted(() => {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) return;
      const rec = new SpeechRecognition();
      rec.lang = 'zh-CN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e: any) => {
        const text = e.results[0][0].transcript;
        transcript.value = text;
        processInput(text);
      };
      rec.onend = () => { listening.value = false; };
      rec.onerror = () => { listening.value = false; };
      recognition.value = rec;
    });

    onBeforeUnmount(() => {
      window.speechSynthesis?.cancel();
      recognition.value?.abort();
    });

    // 处理用户输入（语音或点击推荐问题）
    function processInput(text: string) {
      const result = matchQA(text);
      reply.value = result.display;
      antifraud.value = result.antifraud
        ? '⚠️ 提示：请仅通过银行官方渠道办理碳资产质押贷款，谨防虚假融资平台诈骗。'
        : '';
      open.value = true;
      speaking.value = true;
      shaking.value = true;
      setTimeout(() => { shaking.value = false; }, 600);
      speak(result.answer);
      // 播报完毕后恢复状态（估算时长）
      const duration = result.answer.length * 160 + 500;
      setTimeout(() => { speaking.value = false; }, duration);
    }

    // 开始/停止语音监听
    function toggleListen() {
      if (!recognition.value) {
        alert('当前浏览器不支持语音识别，请使用 Chrome 浏览器。');
        return;
      }
      if (listening.value) {
        recognition.value.stop();
        listening.value = false;
      } else {
        transcript.value = '';
        reply.value = '';
        antifraud.value = '';
        recognition.value.start();
        listening.value = true;
      }
    }

    // 推荐问题列表（展示用）
    const QUICK = [
      '如何申请光伏绿色信贷？',
      '碳配额质押融资流程？',
      '当前碳市场行情？',
      'CCER减排量怎么计算？',
    ];

    return () => (
      <div class="da-wrap">
        {/* 对话气泡 */}
        {open.value && (
          <div class="da-bubble">
            {/* 关闭按钮 */}
            <button class="da-close" onClick={() => { open.value = false; window.speechSynthesis?.cancel(); }}>✕</button>

            {/* AI 回复 */}
            <div class="da-reply">
              {speaking.value && <span class="da-typing">●●●</span>}
              {reply.value.split('\n').map((line, i, arr) => (
                <span key={i}>{line}{i < arr.length - 1 ? <br /> : null}</span>
              ))}
            </div>

            {/* 反诈提示 */}
            {antifraud.value && (
              <div class="da-antifraud">{antifraud.value}</div>
            )}

            {/* 识别内容 */}
            {transcript.value && (
              <div class="da-transcript">🎙 "{transcript.value}"</div>
            )}

            {/* 快捷问题 */}
            <div class="da-quick-title">点击提问：</div>
            <div class="da-quick-list">
              {QUICK.map((q, i) => (
                <div key={i} class="da-quick-item" onClick={() => processInput(q)}>{q}</div>
              ))}
            </div>
          </div>
        )}

        {/* 数字人形象 + 麦克风按钮 */}
        <div class="da-avatar-wrap">
          {/* 说话时的波纹 */}
          {speaking.value && <div class="da-ripple" />}
          {listening.value && <div class="da-ripple da-ripple-listen" />}

          <img
            class={['da-avatar', shaking.value && 'da-shake', speaking.value && 'da-bounce']}
            src={keaiImg}
            alt="数字人助手"
            onClick={() => { open.value = !open.value; }}
          />

          {/* 麦克风按钮 */}
          <button
            class={['da-mic-btn', listening.value && 'active']}
            onClick={toggleListen}
            title={listening.value ? '点击停止' : '点击说话'}
          >
            {listening.value ? '🔴' : '🎙️'}
          </button>

          {/* 状态文字 */}
          <div class="da-status">
            {listening.value ? '正在聆听...' : speaking.value ? 'AI 回复中...' : '点我咨询'}
          </div>
        </div>
      </div>
    );
  },
});
