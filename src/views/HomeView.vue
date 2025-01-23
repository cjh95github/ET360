<template>
<div class="videoContainer">
  <video src="../assets/video/home.mp4" class="homeVideo" autoplay muted preload="auto" loop @canplay="onVideoReady" />
</div>
<div class="content">
  <div class="introduce">
    <div class="left">
      <div class="design">
        <p class="fused">Fuse.Design</p>
        <p class="fused">Fuse.Skin</p>
        <p class="fused">Fuse.Promote</p>
        <p class="fused">Fuse.Editor</p>
      </div>
      <p class="explain">行业领先的设计解决方案提供者</p>
    </div>
    <div class="right">
      Fuse.为前端研发人员提供工具与组件，加速产品开发，提升效能。为运营设计师一站式提供素材，避免繁琐操作，提高效率。助力运营业务方整合功能、调配资源，高效开展活动。协助产品业务方轻松完成自定义换肤，降低技术门槛。致力于为不同角色提供高效赋能，解决工作痛点，推动业务提升。
    </div>
  </div>
  <div class="toolsContainer" @mouseover="changeHoverIndex" @mouseleave="removeHoverIndex">
    <div class="toolsItem" v-for="(item, index) in toolsList" :key="index" :data-index="index"
      :class="{ 'focus': hoverIndex == index }">
      <div class="header" v-if="item.header">
        <p class="main" v-if="item.header.main">{{ item.header.main }}</p>
        <p class="sub" v-if="item.header.sub">{{ item.header.sub }}</p>
        <p class="divide" v-if="item.header.divide"></p>
        <p class="text" v-if="item.header.text">{{ item.header.text }}</p>
        <p class="experience" v-if="item.header.experience">
          <a class="experienceBtn" :href="item.header.experience.url">{{ item.header.experience.btnText }}</a>
          <img :src="item.header.experience.iconUrl" alt="icon" class="arrow_white_right" />
          <img :src="item.header.experience.iconBlackUrl" alt="icon" class="arrow_black_right" />
        </p>
      </div>
      <div class="footer" v-if="item.footer">
        <img :src="item.footer.animationUrl" class="animation"
          :style="{ display: hoverIndex == index ? 'none' : 'block' }" />
        <img :src="item.footer.animationDarkUrl" class="animation"
          :style="{ display: hoverIndex == index ? 'block' : 'none' }" />
      </div>
    </div>
  </div>
</div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
const isMounted = ref(false)
const route = useRoute()

const isDev = process.env.NODE_ENV === 'development'
const designUrl = isDev ? 'http://106.15.106.115/vitePress/developDoc' : 'http://106.15.106.115/vitePress/developDoc'
const skinUrl = isDev ? 'http://106.15.106.115/themeConfigPage' : 'http://106.15.106.115/themeConfigPage'
const editorUrl = isDev ? 'http://106.15.106.115/bannerEditor/#' : 'http://106.15.106.115/bannerEditor/#'

const toolsList = ref([
  {
    header: {
      main: 'Fuse.Design',
      sub: '前端研发组件库',
      divide: true,
      text: '为前端研发人员提供工具与组件，加速产品开发，提升效能。',
      experience: {
        btnText: '立即体验',
        iconUrl: '/src/assets/images/arrow_white.png',
        iconBlackUrl: '/src/assets/images/arrow_black.png',
        url: designUrl
      }
    },
    footer: {
      animationUrl: '/src/assets/webp/design.webp',
      animationDarkUrl: '/src/assets/webp/design_dark.webp'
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
        iconUrl: '/src/assets/images/arrow_white.png',
        iconBlackUrl: '/src/assets/images/arrow_black.png',
        url: skinUrl
      }
    },
    footer: {
      animationUrl: '/src/assets/webp/skin.webp',
      animationDarkUrl: '/src/assets/webp/skin_dark.webp'
    }
  },
  {
    header: {
      main: 'Fuse.Promote',
      sub: '活动运营推广工具',
      divide: true,
      text: '智能便捷的模板体系，一键精准投放运营目标人群，降本增效。',
      experience: {
        btnText: '立即体验',
        iconUrl: '/src/assets/images/arrow_white.png',
        iconBlackUrl: '/src/assets/images/arrow_black.png',
      }
    },
    footer: {
      animationUrl: '/src/assets/webp/promote.webp',
      animationDarkUrl: '/src/assets/webp/promote_dark.webp',
    }
  },
  {
    header: {
      main: 'Fuse.Editor',
      sub: '运营banner生成工具',
      divide: true,
      text: '利用CHERY AI，快速生成专业Banner，创意速成。',
      experience: {
        btnText: '立即体验',
        iconUrl: '/src/assets/images/arrow_white.png',
        iconBlackUrl: '/src/assets/images/arrow_black.png',
        url: editorUrl
      }
    },
    footer: {
      animationUrl: '/src/assets/webp/editor.webp',
      animationDarkUrl: '/src/assets/webp/editor_dark.webp'
    }
  }
])

const hoverIndex = ref(null)

const changeHoverIndex = e => {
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

const mounted = async () => {
  // await api.getData('sss')
  console.log(route, 'router')
  isMounted.value = true
}
onMounted(mounted)

const onVideoReady = () => {
  console.log("Video is ready to play!");
}
</script>
<style scoped>
.videoContainer {
  width: 100%;
  height: 57.5rem;
  opacity: 1;
  overflow: hidden;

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
  background: #FAFAFA;

  .introduce {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12.8125rem;

    .left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1.3125rem;

      .design {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        gap: .5rem;
        font-family: Helvetica;
        font-size: 20px;
        font-weight: bold;
        line-height: 150%;
        letter-spacing: 0em;
        font-variation-settings: "opsz" auto;
        color: #1A1A1A;
        position: relative;
        height: 2.5625rem;
        width: 100%;
        overflow-y: hidden;

        .fused {
          height: 2.5625rem;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          position: absolute;
          bottom: 0;
          white-space: nowrap;
          animation: scrollUp 3s linear infinite;
        }
      }

      .explain {
        font-family: MiSans;
        font-size: 48px;
        font-weight: 305;
        line-height: 122%;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-variation-settings: "opsz" auto;
        color: #292929;
      }
    }

    .right {
      font-family: MiSans;
      font-size: 14px;
      font-weight: 305;
      line-height: 150%;
      text-transform: capitalize;
      letter-spacing: 0.1em;
      font-variation-settings: "opsz" auto;
      color: #333333;
    }
  }

  .toolsContainer {
    margin-top: 8.9375rem;
    width: 100%;
    height: 31.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(20.0938rem, 1fr));
    gap: .875rem;

    .toolsItem {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      border-radius: 1.25rem;
      background: #FFFFFF;
      transition: background-color 0.5s linear;
      padding: 2rem;

      .header {
        .main {
          font-family: Helvetica;
          font-size: 1.25rem;
          font-weight: bold;
          line-height: 150%;
          letter-spacing: 0.1em;
          font-variation-settings: "opsz" auto;
          /* 深色配色/主标题 */
          color: #3D3D3D;
        }

        .sub {
          margin-top: .1875rem;
          font-family: MiSans;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          letter-spacing: 0.1em;
          font-variation-settings: "opsz" auto;
          color: #3D3D3D;
        }

        .divide {
          width: 16.125rem;
          height: 1px;
          background: #35353B;
          margin-top: .75rem;
          margin-bottom: .75rem;
          visibility: hidden;
          transition: visibility 0.3s ease-in-out;
        }

        .text {
          font-family: MiSans;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          text-transform: capitalize;
          letter-spacing: 0.1em;
          font-variation-settings: "opsz" auto;
          color: #3D3D3D;
          visibility: hidden;
          transition: visibility 0.3s ease-in-out;
        }

        .experience {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          border-radius: 6.25rem;
          gap: .25rem;
          height: 2rem;
          width: 6.3125rem;
          border: 1px solid #16161A;
          margin-top: 1rem;
          visibility: hidden;
          transition: visibility 0.3s ease-in-out;

          .experienceBtn {
            font-family: MiSans;
            font-size: 14px;
            font-weight: 305;
            line-height: 150%;
            text-transform: capitalize;
            letter-spacing: 0.1em;
            font-variation-settings: "opsz" auto;
            color: #3D3D3D;
            cursor: pointer;
            text-decoration: none;
          }

          .arrow_white_right {
            width: .625rem;
            height: .625rem;
            display: none;
          }

          .arrow_black_right {
            width: .625rem;
            height: .625rem;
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
      }
    }

    .focus {
      background-color: #252C30;

      .header {
        .main {
          color: #FFFFFF;
        }

        .sub {
          color: #FFFFFF;
        }

        .divide {
          background: #EBEBED;
          visibility: visible;
        }

        .text {
          color: #FFFFFF;
          visibility: visible;
        }

        .experience {
          border: 1px solid #FFFFFF;
          visibility: visible;
          transition: background-color 0.5s linear;

          .experienceBtn {
            color: #FFFFFF;
          }

          .arrow_white_right {
            width: .625rem;
            height: .625rem;
            display: block;
          }

          .arrow_black_right {
            width: .625rem;
            height: .625rem;
            display: none;
          }
        }

        .experience:hover {
          background-color: #FFFFFF;

          .experienceBtn {
            color: #252C30;
          }

          .arrow_white_right {
            width: .625rem;
            height: .625rem;
            display: none;
          }

          .arrow_black_right {
            width: .625rem;
            height: .625rem;
            display: block;
          }
        }
      }
    }
  }

  /* 定义关键帧动画 */
  @keyframes scrollUp {
    0% {
      transform: translateY(100%);
      /* 初始位置在容器外（下方） */
    }

    100% {
      transform: translateY(-100%);
      /* 结束时位置在容器外（上方） */
    }
  }
}
</style>
