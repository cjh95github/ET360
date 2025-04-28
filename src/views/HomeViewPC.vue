<template>
  <div class="home-page-container">
    <div class="container" id="container">
      <!--      <div class="videoBg" :style="{ visibility: isVideoReady ? 'visible' : 'hidden' }"></div>-->
      <video
        poster="https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/poster.png"
        src="https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/home.mp4"
        class="homeVideo"
        autoplay
        muted
        preload="metadata"
        loop
        @canplay="onVideoReady"
      />
      <!--      <div class="camera-switch">-->
      <!--        <Switch v-model:checked="cameraEnabled" @change="handleCamera" class="camera-switch-item">-->
      <!--        </Switch>-->
      <!--      </div>-->
    </div>
    <!--    <Button style="display: none" type="primary" @click="handleCamera" class="camera-toggle">-->
    <!--      {{ cameraEnabled ? '关闭' : '开启' }}相机-->
    <!--    </Button>-->
    <div class="video-mask" v-show="isVideoReady"></div>
    <div class="content">
      <div class="introduce">
        <div class="swiper">
          <div class="designContainer">
            <div class="prefix">Fuse.</div>
            <div class="design" ref="designRef">
              <span class="fused">{{ currentWord }}</span>
              <span class="mouse"></span>
            </div>
          </div>
        </div>
        <div class="bottom">
          <span class="explain">
            <span v-for="(item, index) in explainArr" :key="index" class="word" ref="wordRefs">{{
              item
            }}</span>
          </span>
          <span class="fuseFunction">
            <span
              class="word"
              v-for="(item, index) in fuseFunctionArr"
              :key="index"
              ref="fuseFunctionRefs"
              >{{ item }}</span
            >
          </span>
        </div>
      </div>
      <div class="slider-wrapper">
        <div
          class="toolsContainer"
          @mouseover="changeHoverIndex"
          @mouseleave="removeHoverIndex"
          :style="containerStyle"
        >
          <div
            class="toolsItem"
            v-for="(item, index) in toolsList"
            :key="index"
            :data-index="index"
            :class="{ focus: hoverIndex == index }"
            ref="toolsRefs"
          >
            <div class="header" v-if="item.header">
              <p class="main" v-if="item.header.main">{{ item.header.main }}</p>
              <p class="sub" v-if="item.header.sub">{{ item.header.sub }}</p>
              <p class="divide" v-if="item.header.divide"></p>
              <p class="text" v-if="item.header.text">{{ item.header.text }}</p>
              <p
                class="experience"
                :class="{ disabled: !item.header.experience.pcUrl }"
                v-if="item.header.experience"
              >
                <a class="experienceBtn" :href="item.header.experience.pcUrl">
                  {{ item.header.experience.btnText }}
                </a>
                <img
                  v-show="item.header.experience.iconUrl"
                  :src="item.header.experience.iconUrl"
                  alt="icon"
                  class="arrow_white_right"
                />
                <img
                  v-show="item.header.experience.iconBlackUrl"
                  :src="item.header.experience.iconBlackUrl"
                  alt="icon"
                  class="arrow_black_right"
                />
              </p>
            </div>
            <div class="footer" v-if="item.footer">
              <img
                :src="item.footer.animationUrl"
                class="animation"
                :class="{ circle: index === 2 }"
                :style="{ display: hoverIndex == index ? 'none' : 'block' }"
              />
              <img
                :src="item.footer.animationDarkUrl"
                class="animation"
                :class="{ circle: index === 2 }"
                :style="{ display: hoverIndex == index ? 'block' : 'none' }"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="slider-btns">
        <div class="prev-btn" :class="{ disabled: currentIndex === 0 }" @click="prevPage">
          <LeftOutlined />
        </div>
        <div class="next-btn" :class="{ disabled: currentIndex === 1 }" @click="nextPage">
          <RightOutlined />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toolsList as _toolsList, fuseFunctionWords, explainWords } from './data.js'
import { onMounted, ref, onBeforeUnmount, computed } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GlassBall } from '../../public/homePageThreeJs/3dBundle.js'
import { Button, Switch } from '@design-middle-center/fuse-design-vue'
import { LeftOutlined, RightOutlined } from '@ant-design/icons-vue'
// 注册 ScrollTrigger 插件
gsap.registerPlugin(ScrollTrigger)

const isVideoReady = ref(false)
const designRef = ref(null)
const explainArr = ref(explainWords.split(''))
const wordRefs = ref([])
const fuseFunctionArr = ref(fuseFunctionWords.split(''))
const fuseFunctionRefs = ref([])
const toolsList = ref(_toolsList)
const hoverIndex = ref(null)
const glassBall = ref(null)
const cameraEnabled = ref(false)
const changeHoverIndex = (e) => {
  if (e.target && e.target.classList.contains('toolsItem')) {
    hoverIndex.value = e.target?.dataset?.index || null
  } else {
    const closestAncestor = e.target?.closest('.toolsItem')
    hoverIndex.value = closestAncestor?.dataset?.index || null
  }
}

const removeHoverIndex = () => {
  hoverIndex.value = null
}

const currentIndex = ref(0)
const isAnimating = ref(false)
const pageCount = ref(2)

// 容器样式计算
const containerStyle = computed(() => ({
  // 这边写75而不是100 是因为第一页4条 第二页3条 每次只能移动3/4页  才能保证到每一页都显示4条
  transform: `translateX(calc(-${currentIndex.value * 75}% - ${currentIndex.value * 22}px))`,
  transition: 'transform 0.3s ease-in-out'
}))

// 行业领先的设计解决方案提供者 动画
const startExplainAnimation = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.explain',
      start: 'top 80%',
      end: 'top 40%',
      scrub: true
    }
  })
  wordRefs.value.forEach((el) => {
    tl.fromTo(
      el,
      { opacity: 0.2, duration: 0.2, ease: 'power1.out', stagger: { each: 0.4 } },
      { opacity: 1 }
    )
  })
}

// Fuse.功能 动画
const startFuseFunctionAnimation = () => {
  const tl = gsap.timeline({ paused: true })
  tl.from(document.getElementsByClassName('fuseFunction'), {
    opacity: 0,
    duration: 3,
    delay: 0,
    ease: 'power1.out',
    stagger: { amount: 0.2 }
  })
  // fuseFunctionRefs.value.forEach(el => {
  //   tl.from(el, { opacity: 0, duration: 0.05, delay: 0, ease: "power1.out", stagger: { amount: 0.2 } });
  // })
  createScrollTrigger(document.getElementsByClassName('fuseFunction'), tl)
}

const createScrollTrigger = (triggerElement, timeline, config = {}) => {
  // Reset tl when scroll out of view past bottom of screen
  ScrollTrigger.create({
    trigger: triggerElement,
    start: config.start || 'top bottom',
    onLeaveBack: () => {
      timeline.progress(0)
      timeline.pause()
    },
    onEnter: () => {
      timeline.progress(0)
      timeline.play()
    }
  })
  // Play tl when scrolled into view (60% from top of screen)
  // ScrollTrigger.create({
  //   trigger: triggerElement,
  //   start: config.start || 'top 85%',
  //
  // })
}

// 单词列表
const words = ['Design', 'Skin', 'Promote', 'Editor']
const currentWord = ref('') // 当前显示的单词
let wordIndex = 0 // 当前单词索引
let maxLength = Math.max(...words.map((word) => word.length))

const typeEffect = () => {
  let word = words[wordIndex] // 取当前单词
  const tl = gsap.timeline({
    repeat: -1, // 无限循环
    repeatDelay: 1, // 停留时间
    onRepeat: () => {
      wordIndex = (wordIndex + 1) % words.length // 切换到下一个单词
      word = words[wordIndex] // 取当前单词
    }
  })

  // **逐个字母出现**
  for (let i = 0; i <= maxLength; i++) {
    tl.to(
      {},
      {
        duration: 0.1, // 每个字母出现间隔时间
        onUpdate: () => {
          currentWord.value = word.slice(0, i)
        }
      }
    )
  }

  // **完整显示后，停留 1 秒**
  tl.to({}, { duration: 1 })

  // **逐个字母消失**
  for (let i = word.length; i >= 0; i--) {
    tl.to(
      {},
      {
        duration: 0.1, // 每个字母消失间隔
        onUpdate: () => {
          currentWord.value = word.slice(0, i)
        }
      }
    )
  }

  // **切换到下一个单词**
  // tl.call(() => {
  //   wordIndex = (wordIndex + 1) % words.length;
  // typeEffect(); // 递归调用，继续播放下个单词动画
  // });
}

// Fuse.产品动画
const toolsRefs = ref([])
const startToolsAnimation = () => {
  const tl = gsap.timeline({ paused: true })
  tl.from('.toolsItem', {
    y: 40,
    opacity: 0,
    duration: 0.5,
    stagger: { amount: 0.5, from: 'start' },
    ease: 'power1.inOut'
  })
  createScrollTrigger(document.getElementsByClassName('toolsContainer'), tl, { start: 'top 90%' })
}
const startThreeJsAnimation = () => {
  const container = document.getElementById('container')
  glassBall.value = new GlassBall(container, '/homePageThreeJs/')
  glassBall.value.onGestureLibReady(() => {
    console.log('手势库加载完成，可以开始使用了！')

    // 在这里执行需要等待手势库加载完成的操作
  })

  onBeforeUnmount(() => {
    console.log('destroy')
    glassBall.value.dispose()
    glassBall.value = null
  })
}
const handleCamera = (checked) => {
  if (checked) {
    //3 调用打开相机接口
    glassBall.value.enableCamera()
    // cameraEnabled.value = true
  } else {
    //4 调用关闭相机接口
    glassBall.value.disableCamera()
    // cameraEnabled.value = false
  }
}

const nextPage = () => {
  if (isAnimating.value) return
  if (currentIndex.value === 1) return
  isAnimating.value = true
  currentIndex.value = (currentIndex.value + 1) % pageCount.value
  setTimeout(() => {
    isAnimating.value = false
  }, 300)
}

const prevPage = () => {
  if (isAnimating.value) return
  if (currentIndex.value === 0) return
  isAnimating.value = true
  currentIndex.value = (currentIndex.value - 1 + pageCount.value) % pageCount.value
  setTimeout(() => {
    isAnimating.value = false
  }, 300)
}

const mounted = async () => {
  typeEffect() // 开始动画
  startExplainAnimation()
  startFuseFunctionAnimation()
  startToolsAnimation()
  // startThreeJsAnimation()
}
onMounted(mounted)

const onVideoReady = () => {
  isVideoReady.value = true
}
</script>

<style scoped lang="scss">
.home-page-container {
  background: #fafafa;
}
.container {
  width: 100%;
  height: 100vh;
  background: #000000;
  opacity: 1;
  position: relative;
  .camera-switch {
    position: absolute;
    right: 56px;
    bottom: 40px;
    background: #fff;
    border-radius: 20px;
    ::v-deep(.camera-switch-item) {
      width: 64px;
      height: 36px;
      .ant-switch-handle {
        height: 32px;
        &::before {
          border-radius: 20px;
          inset-inline-end: -22px;
          background-repeat: no-repeat;
          background-position: center center;
          background-image: url('../assets/svg/camera-off.svg');
        }
      }
      &.ant-switch-checked {
        .ant-switch-handle {
          inset-inline-start: calc(100% - 42px);
          &::before {
            background-image: url('../assets/svg/camera-on.svg');
          }
        }
      }
    }
  }
  .videoBg {
    width: 100%;
    height: 31.25rem;
    background-image: url('../assets/images/videoBg.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    opacity: 1;
    position: absolute;
    left: 0;
    top: 0;
    z-index: 1;
  }

  .homeVideo {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.video-mask{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 240px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%);
}
.content {
  width: 100%;
}

.content {
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  height: auto;
  padding: 6.25rem 3.5rem;

  .introduce {
    .swiper {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 1.375rem;

      .designContainer {
        width: auto;
        height: 2.5625rem;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: flex-start;

        .prefix {
          font-family: Helvetica;
          font-size: 20px;
          font-weight: bold;
          line-height: 150%;
          letter-spacing: 0em;
          font-variation-settings: 'opsz' auto;
          color: #1a1a1a;
          margin-right: 0.5rem;
        }

        .design {
          gap: 0.5rem;
          font-family: Helvetica;
          font-size: 20px;
          font-weight: bold;
          line-height: 150%;
          letter-spacing: 0em;
          font-variation-settings: 'opsz' auto;
          color: #1a1a1a;
          height: 2.5625rem;
          width: 100%;
          display: flex;
          align-items: center;

          .fused {
            height: 2.5625rem;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            white-space: nowrap;
          }

          .mouse {
            margin-left: -0.3rem;
            width: 0.125rem;
            height: 1.125rem;
            background: #1a1a1a;
            display: inline-block;
            animation: blink 0.5s infinite;
            transform: translateY(-1px);
          }
        }
      }
    }

    .bottom {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;

      .explain {
        font-family: MiSans-normal;
        font-size: 48px;
        font-weight: 305;
        line-height: 122%;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #292929;
        width: 35.6%;
      }

      .fuseFunction {
        width: 48.9%;
        font-family: MiSans-normal;
        font-size: 14px;
        font-weight: 305;
        line-height: 150%;
        text-transform: capitalize;
        letter-spacing: 0.1em;
        color: #333333;
        position: relative;

        &::before,
        &::after {
          font-family: MiSans-Normal;
          font-size: 156px;
          font-variation-settings: 'opsz' auto;
          font-weight: 520;
          line-height: unset;
          letter-spacing: 0em;
          color: #3d3d3d;
          opacity: 0.05;
        }

        &::before {
          content: '“';
          position: absolute;
          left: -3rem;
          top: 2.5rem;
        }

        &::after {
          content: '”';
          position: absolute;
          right: -1.5rem;
          bottom: -3.125rem;
        }
      }
    }
  }
  .slider-wrapper {
    position: relative;
    overflow: hidden;
  }
  .toolsContainer {
    margin-top: 8.9375rem;
    width: 100%;
    height: auto;
    min-height: 31.25rem;
    display: grid;
    grid-template-columns: repeat(8, calc(25% - 21px));
    gap: 28px;
    grid-auto-flow: column;
    // overflow: hidden;
    .toolsItem {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      border-radius: 1.25rem;
      background: #ffffff;
      transition: background-color 0.5s ease-in-out;
      padding: 2rem;

      .header {
        width: 100%;
        .main {
          font-family: Helvetica;
          font-size: 1.25rem;
          font-weight: bold;
          line-height: 150%;
          letter-spacing: 0.1em;
          font-variation-settings: 'opsz' auto;
          color: #3d3d3d;
        }

        .sub {
          margin-top: 0.1875rem;
          font-family: MiSans-normal;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          letter-spacing: 0.1em;
          font-variation-settings: 'opsz' auto;
          color: #3d3d3d;
        }

        .divide {
          width: 100%;
          height: 1px;
          background: #35353b;
          margin-top: 0.75rem;
          margin-bottom: 0.75rem;
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.6s ease-in;
        }

        .text {
          font-family: MiSans-normal;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          text-transform: capitalize;
          letter-spacing: 0.1em;
          font-variation-settings: 'opsz' auto;
          color: #3d3d3d;
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.6s ease-in;
        }

        .experience {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          border-radius: 6.25rem;
          gap: 0.25rem;
          height: 2rem;
          width: 6.3125rem;
          border: 1px solid #16161a;
          margin-top: 1rem;
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.6s ease-in;
          cursor: pointer;
          &.disabled {
            opacity: 0.5;
          }
          .experienceBtn {
            font-family: MiSans-normal;
            font-size: 14px;
            font-weight: 305;
            line-height: 2rem;
            text-transform: capitalize;
            letter-spacing: 0.1em;
            font-variation-settings: 'opsz' auto;
            color: #3d3d3d;
            text-decoration: none;
          }

          .arrow_white_right {
            width: 0.625rem;
            height: 0.625rem;
            display: none;
          }

          .arrow_black_right {
            width: 0.625rem;
            height: 0.625rem;
            display: none;
          }
        }
      }

      .footer {
        margin-bottom: 1rem;

        .animation {
          width: 4.25rem;
          height: 4.25rem;
          object-fit: cover;
        }

        .circle {
          width: 4.625rem;
          height: 4.625rem;
        }
      }
    }

    .focus {
      background-color: #252c30;

      .header {
        .main {
          color: #ffffff;
        }

        .sub {
          color: #ffffff;
        }

        .divide {
          background: #ebebed;
          opacity: 1;
          visibility: visible;
        }

        .text {
          color: #ffffff;
          opacity: 1;
          visibility: visible;
        }

        .experience {
          border: 1px solid #ffffff;
          opacity: 1;
          visibility: visible;

          .experienceBtn {
            color: #ffffff;
          }

          .arrow_white_right {
            width: 0.625rem;
            height: 0.625rem;
            display: block;
          }

          .arrow_black_right {
            width: 0.625rem;
            height: 0.625rem;
            display: none;
          }
        }

        .experience:hover {
          background-color: #ffffff;
          transition: background-color 0.5s linear;

          .experienceBtn {
            color: #252c30;
          }

          .arrow_white_right {
            width: 0.625rem;
            height: 0.625rem;
            display: none;
          }

          .arrow_black_right {
            width: 0.625rem;
            height: 0.625rem;
            display: block;
          }
        }
      }
    }
  }

  .slider-btns {
    margin-top: 24px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 28px;
    .prev-btn,
    .next-btn {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 50%;
      color: #fff;
      transition: background-color 0.3s;
      &:hover {
        background: rgba(0, 0, 0, 0.7);
      }
      &.disabled {
        cursor: not-allowed;
        background: rgba(0, 0, 0, 0.3);
        &:hover {
          background: rgba(0, 0, 0, 0.3);
        }
      }
    }
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
