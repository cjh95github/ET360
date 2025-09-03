<template>
  <div class="requirement-page">
    <!--高效高质-->
    <div class="page-quality">
      <div class="page-quality--bkg">
        <img :src="requirementPageBkg" alt="" class="common-img" />
      </div>
      <div class="page-quality--content">
        <div class="page-quality--wrap">
          <div class="page-quality--title">高效高质&nbsp;&nbsp;助力业务增长</div>
          <div class="page-quality--desc">
            我们是集团的设计体验中枢，连接品牌、产品与用户，用体验设计赋能商业成长。
          </div>
          <div class="page-quality--submit">
            <div class="btn-wrap">
              <a-button type="primary" size="large" class="btn-quality" @click="handleSubmit"
                >提交设计需求</a-button
              >
              <span class="btn-link" @click="handleOpenDia" @mouseover="handleHover">
                <span class="link-title">视频教程</span>
                <span class="arrow-right" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!--能力矩阵-->
    <div class="page-competency">
      <div class="page-competency--title">能力矩阵</div>
      <div class="page-competency--content">
        <div class="card-item" v-for="(item, idx) in competencyCardList" :key="`#${idx}`">
          <div class="card-item--img-box">
            <img :src="item.imgSrc" alt="" class="common-img" />
          </div>
          <div class="card-item--footer">
            <div class="title">{{ item.title }}</div>
            <div class="sub-title">{{ item.subTitle }}</div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="diaVisible" class="dialog-mask">
      <div class="close-icon" @click="diaVisible = false">
        <svg
          style="width: 24px; height: 24px"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1024 1024"
        >
          <path
            fill="currentColor"
            d="M764.288 214.592 512 466.88 259.712 214.592a31.936 31.936 0 0 0-45.12 45.12L466.752 512 214.528 764.224a31.936 31.936 0 1 0 45.12 45.184L512 557.184l252.288 252.288a31.936 31.936 0 0 0 45.12-45.12L557.12 512.064l252.288-252.352a31.936 31.936 0 1 0-45.12-45.184z"
          ></path>
        </svg>
      </div>
      <div class="dialog-content">
        <video
          ref="videoPlayer"
          controls
          autoplay
          style="width: 100%; height: 100%"
          src="https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/iChery20250829-144923.mp4"
        ></video>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onUnmounted, nextTick, onMounted } from 'vue'
import { Modal } from '@design-middle-center/fuse-design-vue'
import requirementPageBkg from '@/assets/images/requirement/requirement-page-bkg.webp'
import design from '@/assets/images/requirement/design.webp'
import innovation from '@/assets/images/requirement/innovation.webp'
import ai from '@/assets/images/requirement/ai.webp'
import brand from '@/assets/images/requirement/brand.webp'
import arrowRight from '@/assets/images/requirement/arrow-right.webp'
import arrowRightHover from '@/assets/images/requirement/arrow-right-hover.webp'
import { useMainStore } from '@/stores/main.ts'
import { useMeta } from '../../composables/useMeta'
const { setDescription, setTitle } = useMeta()
const useMain = useMainStore()
const videoPlayer = ref(null)
const competencyCardList = ref([
  {
    imgSrc: design,
    title: 'UI设计',
    subTitle: '网站&APP设计'
  },
  {
    imgSrc: innovation,
    title: '内容创意',
    subTitle: '短视频/KV视觉/视觉脚本'
  },
  {
    imgSrc: ai,
    title: 'AI赋能',
    subTitle: '插件开发/智能走查/AIGC工具'
  },
  {
    imgSrc: brand,
    title: '品牌视觉',
    subTitle: '包装设计/品牌规范/KV系统'
  }
])
const diaVisible = ref(false)
const handleSubmit = () => {
  window.open(
    'https://project.feishu.cn/ijt0yo/story/create?parentUrl=%2Fijt0yo%2Fstory%2Fhomepage',
    '_blank'
  )
}
onMounted(() => {
  setDescription('需求页面 - 提交设计需求，快速生成定制化组件配置方案，提升开发效率与用户体验。')
  setTitle('需求页面 - Fuse.')
  initData()
})

const handleOpenDia = () => {
  diaVisible.value = true
}

function initData() {
  useMain.setAllBlackStatus(true)
  useMain.setHeaderLogoClass('requirement-page-header-logo')
}
onUnmounted(() => {
  useMain.setAllBlackStatus(false)
  useMain.setHeaderLogoClass('')
})
</script>
<style scoped lang="scss">
.requirement-page {
  position: relative;
  min-height: 100vh;
  background: #fff;
}
.page-quality {
  position: relative;
  height: 100vh;
  &--bkg {
    position: absolute;
    display: inline-block;
    width: 100%;
    height: 100%;
    .common-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  &--content {
    position: absolute;
    display: flex;
    height: 100%;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    margin: 0 110px;
  }
  &--wrap {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
  }
  &--title {
    font-size: 64px;
    font-weight: 520;
    line-height: 1.5;
    color: rgba(0, 0, 0, 0.9);
  }
  &--desc {
    font-size: 24px;
    font-weight: 330;
    line-height: 1.5;
    color: rgba(0, 0, 0, 0.7);
    margin-top: 36px;
  }
  &--submit {
    margin-top: 56px;
    .btn-wrap {
      .btn-quality {
        height: 54px;
        font-size: 20px;
        padding: 0 72px;
        border-radius: 4px !important;
      }
      .btn-link {
        .link-title {
          font-size: 20px;
          font-weight: 330;
          line-height: normal;
          letter-spacing: 0;
          color: rgba(0, 0, 0, 0.7);
          border-bottom: 2px solid rgba(0, 0, 0, 0.7);
          cursor: pointer;
          margin-left: 46px;
        }
        .arrow-right {
          background-image: url('/src/assets/images/requirement/arrow-right.webp');
          background-repeat: no-repeat;
          background-position: center;
          background-size: cover;
          display: inline-block;
          margin-left: 14px;
          width: 20px;
          height: 7px;
          cursor: pointer;
        }
        &:hover {
          .link-title {
            color: #176bf8;
            border-bottom-color: #176bf8;
          }
          .arrow-right {
            background-image: url('/src/assets/images/requirement/arrow-right-hover.webp');
          }
        }
      }
    }
  }
}
.page-competency {
  position: relative;
  height: auto;
  background-color: rgb(250, 250, 250);
  padding: 100px 56px 120px;
  &--title {
    font-size: 36px;
    line-height: 1.5;
    padding-bottom: 64px;
    text-align: center;
  }
  &--content {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    .card-item {
      flex: 1;
      width: 100%;
      height: 322px;
      background-color: #fff;
      padding-left: 32px;

      &--img-box {
        display: block;
        width: 42px;
        height: 42px;
        margin-top: 72px;
        .common-img {
          display: inline-block;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }
      &--footer {
        .title {
          font-size: 24px;
          font-weight: 380;
          margin-top: 64px;
          color: rgba(0, 0, 0, 0.9);
        }
        .sub-title {
          font-size: 14px;
          margin-top: 12px;
          margin-bottom: 78px;
          color: #3d3d3d;
        }
      }
    }
  }
}
.dialog-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 99999;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  .close-icon {
    position: absolute;
    top: 20px;
    right: 20px;
    font-size: 24px;
    color: #fff;
    cursor: pointer;
  }
  .dialog-content {
    background: #000000;
    video {
      max-height: 80vh;
    }
    width: 80vw;
  }
}
</style>
