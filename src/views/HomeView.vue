<template>
  <div class="videoContainer">
    <video
      src="../assets/video/home.mp4"
      class="homeVideo"
      autoplay
      muted
      preload="auto"
      loop
      @canplay="onVideoReady"
    />
  </div>
  <div class="content">
    <!--    <FuseUpload></FuseUpload>-->
    <div class="introduce">
      <div class="left">
        <div class="design">
          <span class="fused">Fuse.</span>
          <span class="fused">Design</span>
        </div>
        <p class="explain">行业领先的设计解决方案提供者</p>
      </div>
      <div class="right">
        Fuse.为前端研发人员提供工具与组件，加速产品开发，提升效能。为运营设计师一站式提供素材，避免繁琐操作，提高效率。助力运营业务方整合功能、调配资源，高效开展活动。协助产品业务方轻松完成自定义换肤，降低技术门槛。致力于为不同角色提供高效赋能，解决工作痛点，推动业务提升。
      </div>
    </div>
    <div class="toolsContainer" @mouseover="changeHoverIndex" @mouseleave="removeHoverIndex">
      <div
        class="toolsItem"
        v-for="(item, index) in toolsList"
        :key="index"
        :data-index="index"
        :class="{ focus: hoverIndex == index }"
      >
        <div class="header" v-if="item.header">
          <p class="main" v-if="item.header.main">{{ item.header.main }}</p>
          <p class="sub" v-if="item.header.sub">{{ item.header.sub }}</p>
          <p class="divide" v-if="item.header.divide"></p>
          <p class="text" v-if="item.header.text">{{ item.header.text }}</p>
          <p class="experience" v-if="item.header.experience">
            <a class="experienceBtn">{{ item.header.experience.btnText }}</a>
            <img :src="item.header.experience.iconUrl" alt="icon" class="arrow_right" />
          </p>
        </div>
        <div class="footer" v-if="item.footer">
          <img :src="item.footer.animationUrl" class="animation" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import FuseUpload from '@/components/fuseUpload.vue'
const isMounted = ref(false)
const route = useRoute()

const toolsList = ref([
  {
    header: {
      main: 'Fuse.Design',
      sub: '前端研发组件库',
      divide: true,
      text: '为前端研发人员提供工具与组件，加速产品开发，提升效能。',
      experience: {
        btnText: '立即体验',
        iconUrl: '/src/assets/svg/arrow-right.svg'
      }
    },
    footer: {
      animationUrl: '/src/assets/webp/white.webp'
    }
  },
  {
    header: {
      main: 'Fuse.Skin',
      sub: '产品一键换肤工具'
    },
    footer: {
      animationUrl: '/src/assets/webp/white.webp'
    }
  },
  {
    header: {
      main: 'Fuse.Promote',
      sub: '活动运营推广工具'
    },
    footer: {
      animationUrl: '/src/assets/webp/white.webp'
    }
  },
  {
    header: {
      main: 'Fuse.Editor',
      sub: '运营banner生成工具'
    },
    footer: {
      animationUrl: '/src/assets/webp/white.webp'
    }
  }
])

const hoverIndex = ref(null)

const changeHoverIndex = (e) => {
  hoverIndex.value = e.target.dataset.index || null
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
  console.log('Video is ready to play!')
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
  background: #fafafa;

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
        gap: 0.5rem;
        font-family: Helvetica;
        font-size: 20px;
        font-weight: bold;
        line-height: 150%;
        letter-spacing: 0em;
        font-variation-settings: 'opsz' auto;
        color: #1a1a1a;
      }

      .explain {
        font-family: MiSans;
        font-size: 48px;
        font-weight: 305;
        line-height: 122%;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-variation-settings: 'opsz' auto;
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
      font-variation-settings: 'opsz' auto;
      color: #333333;
    }
  }

  .toolsContainer {
    margin-top: 8.9375rem;
    width: 100%;
    height: 31.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20.0938rem, 1fr));
    gap: 0.875rem;

    .toolsItem {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      border-radius: 1.25rem;
      background: #ffffff;
      transition: background-color 0.5s linear;
      padding: 2rem;

      .header {
        .main {
          font-family: Helvetica;
          font-size: 1.25rem;
          font-weight: bold;
          line-height: 150%;
          letter-spacing: 0.1em;
          font-variation-settings: 'opsz' auto;
          /* 深色配色/主标题 */
          color: #3d3d3d;
        }

        .sub {
          margin-top: 0.1875rem;
          font-family: MiSans;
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
        }

        .text {
          font-family: MiSans;
          font-size: 14px;
          font-weight: 305;
          line-height: 150%;
          text-transform: capitalize;
          letter-spacing: 0.1em;
          font-variation-settings: 'opsz' auto;
          color: #3d3d3d;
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

          .experienceBtn {
            font-family: MiSans;
            font-size: 14px;
            font-weight: 305;
            line-height: 150%;
            text-transform: capitalize;
            letter-spacing: 0.1em;
            font-variation-settings: 'opsz' auto;
            color: #3d3d3d;
            cursor: pointer;
          }

          .arrow_right {
            width: 0.625rem;
            height: 0.625rem;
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
        }

        .text {
          color: #ffffff;
        }

        .experience {
          border: 1px solid #ffffff;

          .experienceBtn {
            color: #ffffff;
          }
        }
      }
    }
  }
}
</style>
