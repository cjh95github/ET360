<template>
  <div class="videoContainer">
    <div class="videoBg" :style="{ visibility: isVideoReady ? 'visible' : 'hidden' }"></div>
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
    <div class="toolsContainer" @mouseover="changeHoverIndex" @mouseleave="removeHoverIndex">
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
          <p class="experience" v-if="item.header.experience">
            <a class="experienceBtn" :href="item.header.experience.url">{{
              item.header.experience.btnText
            }}</a>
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
</template>

<script setup>
import { getAssetsFile } from '@/utils/util.js'
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// 注册 ScrollTrigger 插件
gsap.registerPlugin(ScrollTrigger)

const isVideoReady = ref(false)
const designRef = ref(null)
const HOST_URL = import.meta.env.VITE_HOST_URL
const isDev = process.env.NODE_ENV === 'development'
const designUrl = isDev ? `${HOST_URL}/vitePress/developDoc` : `${HOST_URL}/vitePress/developDoc`
const skinUrl = isDev ? `${HOST_URL}/themeConfigPage` : `${HOST_URL}/themeConfigPage`
const editorUrl = isDev ? `${HOST_URL}/bannerEditor/#` : `${HOST_URL}/bannerEditor/#`

const explainWords = '行业领先的设计解决方案提供者'
const explainArr = ref(explainWords.split(''))
const wordRefs = ref([])

const fuseFunctionWords =
  'Fuse.为前端研发人员提供工具与组件，加速产品开发，提升效能。为运营设计师一站式提供素材，避免繁琐操作，提高效率。助力运营业务方整合功能、调配资源，高效开展活动。协助产品业务方轻松完成自定义换肤，降低技术门槛。致力于为不同角色提供高效赋能，解决工作痛点，推动业务提升。'
const fuseFunctionArr = ref(fuseFunctionWords.split(''))
const fuseFunctionRefs = ref([])

const toolsList = ref([
  {
    header: {
      main: 'Fuse.Design',
      sub: '前端研发组件库',
      divide: true,
      text: '为前端研发人员提供工具与组件，加速产品开发，提升效能。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        url: designUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/design.webp'),
      animationDarkUrl: getAssetsFile('webp/design_dark.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Skin',
      sub: '产品一键换肤工具',
      divide: true,
      text: '千人千面一键换肤工具，体验强大风格配置与代码生成，无缝衔接。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        url: skinUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/skin.webp'),
      animationDarkUrl: getAssetsFile('webp/skin_dark.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Promote',
      sub: '活动运营推广工具',
      divide: true,
      text: '智能便捷的模板体系，一键精准投放运营目标人群，降本增效。',
      experience: {
        btnText: '敬请期待'
        // iconUrl: getAssetsFile('images/arrow_white.png'),
        // iconBlackUrl: getAssetsFile('images/arrow_black.png')
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/promote.webp'),
      animationDarkUrl: getAssetsFile('webp/promote_dark.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Editor',
      sub: '运营banner生成工具',
      divide: true,
      text: '利用CHERY AI，快速生成专业Banner，创意速成。',
      experience: {
        btnText: '敬请期待'
        // iconUrl: getAssetsFile('images/arrow_white.png'),
        // iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        // url: editorUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/editor.webp'),
      animationDarkUrl: getAssetsFile('webp/editor_dark.webp')
    }
  }
])

const hoverIndex = ref(null)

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
let timeoutId = null
// const beginAnimation = () => {
//   let index = 0
//   let t1 = null,
//     t2 = null
//   timeoutId = setInterval(() => {
//     index++
//     t1 && clearTimeout(t1)
//     t2 && clearTimeout(t2)
//     if (index >= 4) {
//       designRef.value.style.transform = `translateY(-${index * 100}%)`
//       index = 0
//       t1 = setTimeout(() => {
//         designRef.value.style.transition = 'none'
//         designRef.value.style.transform = 'translateY(0)'
//       }, 500)
//       t2 = setTimeout(() => {
//         designRef.value.style.transition = 'transform 0.5s linear'
//       }, 1000)
//     } else {
//       designRef.value.style.transform = `translateY(-${index * 100}%)`
//     }
//   }, 1500)
// }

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

const mounted = async () => {
  typeEffect() // 开始动画
  startExplainAnimation()
  startFuseFunctionAnimation()
  startToolsAnimation()
}
onMounted(mounted)

onUnmounted(() => {
  timeoutId && clearInterval(timeoutId)
})

const onVideoReady = () => {
  isVideoReady.value = true
}
</script>
<style scoped>
.videoContainer {
  width: 100%;
  height: 100vh;
  opacity: 1;
  overflow: hidden;
  position: relative;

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

.content {
  width: 100%;
  height: auto;
  padding: 6.25rem 3.5rem;
  background: #fafafa;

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

  .toolsContainer {
    margin-top: 8.9375rem;
    width: 100%;
    height: 31.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16.0938rem, 1fr));
    gap: 0.875rem;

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
          width: 16.125rem;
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

          .experienceBtn {
            font-family: MiSans-normal;
            font-size: 14px;
            font-weight: 305;
            line-height: 2rem;
            text-transform: capitalize;
            letter-spacing: 0.1em;
            font-variation-settings: 'opsz' auto;
            color: #3d3d3d;
            cursor: pointer;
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
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
