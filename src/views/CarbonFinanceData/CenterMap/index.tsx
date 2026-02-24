import { defineComponent } from 'vue';
import './style.less';
import './circle.less';

// ─────────────────────────────────────────────────────────
//  getImageUrl 工具函数
//  作用：根据文件名和路径前缀，拼出 /assets/ 下图片的真实
//        打包后 URL（Vite 的 import.meta.url 方式）
//  参数：
//    name  - 图片文件名，如 'AI.png'
//    path  - assets 子目录，默认 'artificial-intelligence'
// ─────────────────────────────────────────────────────────
const getImageUrl = (name: string, path = 'artificial-intelligence') =>
  new URL(`../../../assets/${path}/${name}`, import.meta.url).href;

export default defineComponent({
  setup() {
    return () => (
      // ─────────────────────────────────────────────────
      //  最外层容器 .ai-center
      //  在 style.less 中设置了宽高、背景粒子图、flex布局
      // ─────────────────────────────────────────────────
      <div class="ai-center">

        {/* ── 顶部标题栏 ──
            .vlc-top-realtime-data：横向居中的标题文字
            【可改】：把文字换成你想要的内容，如"智慧碳金融中心" */}
        <div class="vlc-top-realtime-data">
          <span>智慧碳金融中心</span>
        </div>

        {/* ── 动画图层容器 .aic-animation-imgs ──
            position: relative，所有子元素都用 position: absolute 定位 */}
        <div class="aic-animation-imgs">

          {/* 1. 底层平台底图
              main-view.png：一张扁平的科技感底座图（宽度100%铺满）
              【可改】：换成你自己的光伏底座图 */}
          <img class="aicai-mv"
            src={getImageUrl('main-view.png', 'achievement-aggregation')} />

          {/* 2. 光晕/光效层
              light.png：一张大的光晕图，叠在底图上
              CSS 动画 aicaimlight：透明度在 0.3~0.8 之间循环，产生"闪烁"感
              【可改】：换成不同颜色的光晕图，或调 opacity 范围 */}
          <img class="aicaim-light"
            src={getImageUrl('light.png', 'achievement-aggregation')} />

          {/* 3. 中心建筑/主体形象
              solar-station.svg：光伏电站阵列图（透视角度3排×4列）
              CSS 动画 hover-animation1：上下漂浮
              【可改】：换成其他光伏主题图片，修改 width 调整大小 */}
          <img class="aicaim-building"
            src={getImageUrl('solar-station.svg')} />

          {/* 4. 横幅/标语图
              gwgsdrp.png：底部的一条横向文字图（国网公司口号等）
              【可改】：换成光伏/碳金融相关标语图，或隐藏 */}

          {/* 5. 漂浮 Logo 图标（3个）
              每个有独立的 top/left 定位 + hover-animation 上下漂浮动画
              【可改】：
                - 换成光伏企业/金融机构 logo
                - 调整 top/left 改变位置
                - 调整 animation 中的 duration 改变速度 */}


          {/* ── 6 个浮动气泡圆圈 ──────────────────────────
              .aica-circle 是整体容器（绝对定位的椭圆区域）
              每个 .circle.circleN 内部结构相同，只有文字/图标不同

              每个圆圈包含4层：
                circle-img-pop      ← 圆形泡泡底图（base1.png），铺满整个圆
                circle-img-bg       ← 装饰性徽章背景（NO1.icon.png），绝对定位
                circle-img-content_icon ← 圆圈内的主题图标，绝对定位
                circle-text-main    ← 圆圈下方的文字说明

              circle.less 中的动画：
                animX: left 从 -4% → 96%（水平漂移）
                animY: top  从 -4% → 96%（垂直漂移）
                scale: transform scale 0.5~1.0（大小呼吸）
              每个圆圈用不同的 animation-delay 实现错开效果

              【★ 如何修改每个圆圈的内容】：
                - 换图标：把 circle-img-content_icon 的 src 换成你的图片
                - 换文字：把 circle-text-main 里的文字改掉
                - 换位置：不需要改（由 circle.less 的动画自动控制随机漂移）
                - 换动画速度：在 circle.less 中找到对应 .circleN，
                              修改 animation 后的时间数值
          ─────────────────────────────────────────────────*/}
          <div class="aica-circle">

            {/* 圆圈1：光伏发电 */}
            <div class="circle circle1">
              <img class="circle-img-pop"    src={getImageUrl('base1.png', 'achievement-aggregation')} />
              <img class="circle-img-bg"     src={getImageUrl('NO1.icon.png', 'achievement-aggregation')} />
              <img class="circle-img-content_icon" src={getImageUrl('qdxy.png')} />
              {/* 【可改】换成 "光伏发电" 或你想要的文字 */}
              <span class="circle-text-main">光伏发电</span>
            </div>

            {/* 圆圈2：碳减排量 */}
            <div class="circle circle2">
              <img class="circle-img-pop"    src={getImageUrl('base1.png', 'achievement-aggregation')} />
              <img class="circle-img-bg"     src={getImageUrl('NO1.icon.png', 'achievement-aggregation')} />
              <img class="circle-img-content_icon" src={getImageUrl('RPA.png')} />
              <span class="circle-text-main">碳减排量</span>
            </div>

            {/* 圆圈3：绿色贷款 */}
            <div class="circle circle3">
              <img class="circle-img-pop"    src={getImageUrl('base1.png', 'achievement-aggregation')} />
              <img class="circle-img-bg"     src={getImageUrl('NO1.icon.png', 'achievement-aggregation')} />
              <img class="circle-img-content_icon" src={getImageUrl('xjsyy.png')} />
              <span class="circle-text-main">绿色贷款</span>
            </div>

            {/* 圆圈4：CCER市场 */}
            <div class="circle circle4">
              <img class="circle-img-pop"    src={getImageUrl('base1.png', 'achievement-aggregation')} />
              <img class="circle-img-bg"     src={getImageUrl('NO1.icon.png', 'achievement-aggregation')} />
              <img class="circle-img-content_icon" src={getImageUrl('zhwl.png')} />
              <span class="circle-text-main">CCER市场</span>
            </div>

            {/* 圆圈5：绿色金融 */}
            <div class="circle circle5">
              <img class="circle-img-pop"    src={getImageUrl('base1.png', 'achievement-aggregation')} />
              <img class="circle-img-bg"     src={getImageUrl('NO1.icon.png', 'achievement-aggregation')} />
              <img class="circle-img-content_icon" src={getImageUrl('kjcxqn.png')} />
              <span class="circle-text-main">绿色金融</span>
            </div>

            {/* 圆圈6：清洁能源 */}
            <div class="circle circle6">
              <img class="circle-img-pop"    src={getImageUrl('base1.png', 'achievement-aggregation')} />
              <img class="circle-img-bg"     src={getImageUrl('NO1.icon.png', 'achievement-aggregation')} />
              <img class="circle-img-content_icon" src={getImageUrl('shudianzhineng.png')} />
              <span class="circle-text-main">清洁能源</span>
            </div>

          </div>
        </div>
      </div>
    );
  },
});
