<template>
  <div class="videoContainer">
    <div class="maskBg"></div>
    <!-- <div class="headerBg"></div> -->
    <img
      src="https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/fuse-home-mb.png"
      alt="Image"
      class="headerBg"
    />
  </div>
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
      <div class="explain">
        <span v-for="(item, index) in explainArr" :key="index" class="word" ref="wordRefs">{{
          item
        }}</span>
      </div>
      <div class="fuseFunction">
        <span
          class="word"
          v-for="(item, index) in fuseFunctionArr"
          :key="index"
          ref="fuseFunctionRefs"
          >{{ item }}</span
        >
      </div>
    </div>
    <div class="toolsContainer">
      <div
        class="toolsItem"
        v-for="(item, index) in toolsList"
        :key="index"
        :data-index="index"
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
            <a
              class="experienceBtn"
              :href="item.header.experience.mobileUrl"
              v-if="item.header.experience.mobileUrl"
              >{{ item.header.experience.btnText }}</a
            >
            <a
              class="experienceBtn"
              v-if="!item.header.experience.mobileUrl"
              @click="alertMsg(item.header.experience.alertInfo)"
              >{{ item.header.experience.btnText }}</a
            >
            <img
              v-show="item.header.experience.iconBlackUrl"
              :src="item.header.experience.iconBlackUrl"
              alt="icon"
              class="arrow_black_right"
            />
          </p>
        </div>
        <div class="footer" v-if="item.footer">
          <img :src="item.footer.animationUrl" class="animation" :class="{ circle: index === 2 }" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toolsList as _toolsList, fuseFunctionWords, explainWords } from './data.js'
import { onMounted, ref } from 'vue'
import { message } from '@design-middle-center/fuse-design-vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// 注册 ScrollTrigger 插件
gsap.registerPlugin(ScrollTrigger)

const designRef = ref(null)
const explainArr = ref(explainWords.split(''))
const wordRefs = ref([])
const fuseFunctionArr = ref(fuseFunctionWords.split(''))
const fuseFunctionRefs = ref([])
const toolsList = ref(_toolsList)

const alertMsg = (msg) => {
  if (!msg) return
  message.info({
    content: msg,
    duration: 3,
    icon: ' ',
    prefixCls: 'my-message'
  })
}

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
    x: -40,
    opacity: 0,
    duration: 0.5,
    stagger: { amount: 0.5, from: 'start' },
    ease: 'power1.inOut'
  })
  createScrollTrigger(document.getElementsByClassName('toolsContainer'), tl, { start: 'top 90%' })
}

const mounted = async () => {
  typeEffect() // 开始动画
  startExplainAnimation()
  startFuseFunctionAnimation()
  // startToolsAnimation()
}
onMounted(mounted)
</script>

<style scoped lang="scss">
.videoContainer {
  width: 100%;
  height: 100vh;
  opacity: 1;
  overflow: hidden;
  position: relative;

  .maskBg {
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
    display: none;
  }

  .headerBg {
    width: 100%;
    height: 100vh;
    object-fit: cover;
    object-position: center;
  }
}

.content {
  width: 100%;
  height: auto;
  padding: 4.5rem 1.25rem 4rem 1.25rem;
  background: #fafafa;

  .introduce {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
    .swiper {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 1rem;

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
    .explain {
      font-family: MiSans-normal;
      font-size: 28px;
      font-weight: 305;
      line-height: 122%;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #292929;
      width: 75.7%;
      margin-bottom: 2.75rem;
    }

    .fuseFunction {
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
        font-family: MiSans-normal;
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
        left: -1.125rem;
        top: 2.5rem;
      }

      &::after {
        content: '”';
        position: absolute;
        right: -0.5rem;
        bottom: -3.125rem;
      }
    }
  }

  .toolsContainer {
    margin-top: 2.25rem;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .toolsItem {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      border-radius: 1.25rem;
      background: #ffffff;
      transition: background-color 0.5s ease-in-out;
      padding: 2rem;

      .header {
        .main {
          font-family: Helvetica;
          font-size: 1.25rem;
          font-weight: bold;
          line-height: 150%;
          letter-spacing: 0.1em;
          color: #16161a;
        }

        .sub {
          margin-top: 0.1875rem;
          font-family: MiSans-normal;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          letter-spacing: 0.1em;
          color: #3d3d3d;
        }

        .divide {
          width: 100%;
          height: 1px;
          background: #35353b;
          margin-top: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .text {
          font-family: MiSans-normal;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          text-transform: capitalize;
          letter-spacing: 0.1em;
          color: #16161a;
        }

        .experience {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          gap: 0.25rem;
          height: 2rem;
          width: 6.3125rem;
          border-radius: 6.25rem;
          border: 1px solid #16161a;
          margin-top: 1rem;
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
            color: #16161a;
            text-decoration: none;
          }

          .arrow_black_right {
            width: 0.625rem;
            height: 0.625rem;
          }
        }
      }

      .footer {
        margin-top: 7.5rem;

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
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
