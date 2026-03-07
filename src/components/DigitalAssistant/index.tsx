import { defineComponent, ref, onMounted, onBeforeUnmount } from 'vue';
import keaiImg from '@/assets/image/keai.jpg';
import './style.less';

// ─── 预设问答库 ────────────────────────────────────────────
// answer 文本用口语化表述，加入语气词和自然停顿（逗号/句号控制节奏）
const QA_LIST: { keys: string[]; answer: string; display: string }[] = [
  {
    keys: ['绿色信贷', '光伏贷款', '信贷', '贷款申请', '怎么申请'],
    answer: '好的，关于光伏绿色信贷呢，您需要准备三样东西：项目备案文件、环评批复，还有企业的财务报表。利率方面，目前是按 LPR 减15个基点来执行的，算是比较优惠了。贷款额度的话，最高能到项目总投资的80%。您要是想进一步了解，可以直接联系我们的绿色金融部哦。',
    display: '申请光伏绿色信贷需准备项目备案、环评批复和财务报表。\n执行 LPR-15BP 优惠利率，最高可贷总投资的 80%。\n欢迎联系绿色金融部！',
  },
  {
    keys: ['碳配额', '质押', '质押融资', '碳资产'],
    answer: '嗯，碳配额质押融资的流程是这样的：首先，您需要在全国碳市场的注册登记系统开个户；然后呢，由第三方机构来评估一下您配额的价值；评估完之后办理质押登记，资金 T加1日就能到账了。利率大概是 LPR 加20个基点，单笔最高可以授信到5000万，还是挺可观的。',
    display: '碳配额质押融资流程：\n① 全国碳市场开户\n② 第三方评估配额价值\n③ 质押登记，T+1 放款\n利率 LPR+20BP，最高 5000 万元。',
  },
  {
    keys: ['CCER', '减排量', '核证', '自愿减排'],
    answer: '好，我来给您解释一下。CCER 就是中国核证自愿减排量，光伏电站的年减排量呢，是按发电量乘以电网排放因子来算的。举个例子吧，一个10兆瓦的光伏电站，一年大概能减排8442吨二氧化碳当量。目前市场上的价格嘛，大约在70块钱一吨左右。',
    display: 'CCER 减排量 = 发电量 × 电网排放因子\n10MW 光伏电站年减排约 8442 吨 CO₂e\n当前市价约 70.76 元/吨',
  },
  {
    keys: ['碳市场', '行情', '价格', '配额价'],
    answer: '您关心的碳市场行情，我来跟您说说最新的情况。全国碳市场配额的最新成交价大概在105块钱一吨，跟年初比的话，涨了有28%。CCER 的挂牌价大约在70块钱一吨，整个年度成交额已经超过292亿了，市场还是蛮活跃的。',
    display: '📊 最新碳市场行情：\n• 碳配额（CEA）：约 105 元/吨，↑28%\n• CCER：约 70.76 元/吨\n• 年成交额：超 292 亿元',
  },
  {
    keys: ['碳中和', '债券', '绿色债券'],
    answer: '碳中和债券呢，有几个硬性要求：首先，募集来的资金要百分之百用于绿色项目；其次，得拿到第三方的绿色认证；另外呀，发行主体的评级需要在 AA 级以上。好处是什么呢？利率普遍比同期限的普通债券低10到30个基点，对咱们优质的光伏企业来说，融资优势还是很明显的。',
    display: '碳中和债券发行条件：\n✓ 资金100%用于绿色项目\n✓ 取得第三方绿色认证\n✓ 主体评级 AA 及以上\n利率比普通债低 10~30BP',
  },
  {
    keys: ['风险', '合规', '管理', '碳管理'],
    answer: '关于碳资产管理呢，我建议您分四步来走。第一步，先做个年度碳盘查，把家底摸清楚；第二步呢，推进光伏自发自用这些低成本的减排方式；第三步，把富余的配额通过金融产品盘活起来；最后第四步，提前了解履约规则，避免出现配额缺口的风险。这些呢，我们都可以提供一站式服务的。',
    display: '企业碳资产管理四步法：\n① 年度碳盘查，摸清底数\n② 光伏自用，低成本减排\n③ 富余配额质押，盘活资金\n④ 提前规划，规避履约缺口',
  },
  {
    keys: ['你好', '您好', '在吗', '帮助', '服务'],
    answer: '您好呀！我是智慧碳金融平台的数字人助手，全天候为您服务的。不管是碳金融、绿色信贷，还是光伏产业的金融问题，都可以来问我。请问您今天想了解点什么呢？',
    display: '您好！我是智慧碳金融平台数字人助手 😊\n7×24 小时为您服务！\n可以咨询：绿色信贷、碳配额质押、\nCCER 减排量、碳市场行情等。',
  },
];

// 反诈关键词
const ANTIFRAUD_KEYS = ['融资', '贷款', '申请', '质押'];

const FALLBACK_ANSWER = '嗯，这个问题暂时超出我的服务范围了。我目前主要负责碳金融、绿色信贷和光伏产业的金融服务这一块。您可以换个相关的问题试试看，也可以直接联系人工客服哈。';
const FALLBACK_DISPLAY = '该问题暂不在服务范围内 😅\n\n可以问我：\n• 光伏绿色信贷申请\n• 碳配额质押融资\n• CCER 减排量核算\n• 碳市场行情';

// 选取最佳普通话语音（严格排除粤语 zh-HK、台湾腔 zh-TW）
function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const cnVoices = voices.filter(v =>
    v.lang === 'zh-CN' || v.lang === 'zh' || v.lang === 'cmn-Hans-CN'
  );
  if (!cnVoices.length) return null;

  // 优先级 1：含 "Natural" / "Online" / "Enhanced" / "Premium" 的高品质语音
  const neural = cnVoices.find(v => /natural|online|enhanced|premium/i.test(v.name));
  if (neural) return neural;

  // 优先级 2：macOS 系统普通话语音（Tingting 婷婷 / Lili 丽丽）
  const macOS = cnVoices.find(v => /tingting|lili/i.test(v.name));
  if (macOS) return macOS;

  // 优先级 3：微软高质量语音（Xiaoxiao、Yunxi、Yunyang 等）
  const msHigh = cnVoices.find(v =>
    /xiaoxiao|yunxi|yunyang|xiaohan|xiaoxuan|yunxia|huihui|kangkang|yaoyao/i.test(v.name)
  );
  if (msHigh) return msHigh;

  // 优先级 4：Google 中文语音
  const google = cnVoices.find(v => /google/i.test(v.name));
  if (google) return google;

  return cnVoices[0];
}

// 将长文本拆成自然句子片段
function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[。；！？])\s*/)
    .map(s => s.trim())
    .filter(Boolean);
}

// 语音合成：分句朗读 + 句间自然停顿
let speakAborted = false;
function speak(text: string, onEnd?: () => void): () => void {
  if (!window.speechSynthesis) { onEnd?.(); return () => {}; }
  window.speechSynthesis.cancel();
  speakAborted = false;

  const sentences = splitSentences(text);
  if (!sentences.length) { onEnd?.(); return () => {}; }

  const voice = pickVoice();
  let idx = 0;

  function speakNext() {
    if (speakAborted || idx >= sentences.length) {
      onEnd?.();
      return;
    }
    const utter = new SpeechSynthesisUtterance(sentences[idx]);
    utter.lang = 'zh-CN';
    utter.rate = 0.92 + Math.random() * 0.08; // 0.92~1.0 微变化
    utter.pitch = 0.98 + Math.random() * 0.06; // 0.98~1.04 微变化
    utter.volume = 1;
    if (voice) utter.voice = voice;

    utter.onend = () => {
      idx++;
      const pause = 180 + Math.random() * 150; // 句间停顿 180~330ms
      setTimeout(speakNext, pause);
    };
    utter.onerror = () => { idx++; speakNext(); };
    window.speechSynthesis.speak(utter);
  }
  speakNext();

  return () => { speakAborted = true; window.speechSynthesis?.cancel(); };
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

    // 初始化语音识别（开启 interimResults 实时显示识别中文字）
    onMounted(() => {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) return;
      const rec = new SpeechRecognition();
      rec.lang = 'zh-CN';
      rec.interimResults = true;   // 实时返回中间结果，减少等待感
      rec.continuous = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e: any) => {
        let fullText = '';
        for (let i = 0; i < e.results.length; i++) {
          fullText += e.results[i][0].transcript;
        }
        transcript.value = fullText;
        const lastResult = e.results[e.results.length - 1];
        if (lastResult?.isFinal) processInput(fullText.trim());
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
      if (!text.trim()) return;
      const result = matchQA(text);
      reply.value = result.display;
      antifraud.value = result.antifraud
        ? '⚠️ 提示：请仅通过银行官方渠道办理碳资产质押贷款，谨防虚假融资平台诈骗。'
        : '';
      open.value = true;
      speaking.value = true;
      shaking.value = true;
      setTimeout(() => { shaking.value = false; }, 500);
      speak(result.answer, () => { speaking.value = false; });
    }
    function stopPlayback() {
      speakAborted = true;
      window.speechSynthesis?.cancel();
      speaking.value = false;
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
        stopPlayback();  // 开始说话前先停止播报，避免声音干扰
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
            <button class="da-close" onClick={() => { open.value = false; stopPlayback(); }}>✕</button>

            {/* AI 回复 + 停止播放 */}
            <div class="da-reply">
              {speaking.value && (
                <span class="da-speak-actions">
                  <span class="da-typing">●●●</span>
                  <button class="da-stop-btn" onClick={stopPlayback} title="停止播报">停止</button>
                </span>
              )}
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
            {listening.value ? (transcript.value ? '识别中...' : '正在聆听...') : speaking.value ? '播报中' : '点我咨询'}
          </div>
        </div>
      </div>
    );
  },
});
