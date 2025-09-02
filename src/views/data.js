import { getAssetsFile } from '@/utils/util.js'
const HOST_URL = import.meta.env.VITE_HOST_URL
const isDev = process.env.NODE_ENV === 'development'
const designUrl = isDev ? `${HOST_URL}/vitePress/developDoc` : `${HOST_URL}/vitePress/developDoc`
const skinUrl = isDev ? `${HOST_URL}/themeConfigPage` : `${HOST_URL}/themeConfigPage`
const editorUrl = isDev ? `https://sit-fuse.mychery.com/fuseEditor` : `${HOST_URL}/fuseEditor`
const researchUrl = `${HOST_URL}/fuseResearch/`

const toolsList = [
  {
    header: {
      main: 'Fuse.Design',
      sub: '设计组件',
      divide: true,
      text: '为前端研发人员提供工具与组件，加速产品开发，提升效能。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        pcUrl: designUrl,
        mobileUrl: designUrl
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
      sub: '换肤平台',
      divide: true,
      text: '千人千面一键换肤工具，体验强大风格配置与代码生成，无缝衔接。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        pcUrl: skinUrl,
        mobileUrl: '',
        alertInfo: '移动端暂不支持查看'
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/skin.webp'),
      animationDarkUrl: getAssetsFile('webp/skin_dark.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Editor',
      sub: '创意设计',
      divide: true,
      text: '利用CHERY AI，快速生成专业Banner，创意速成。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        pcUrl: editorUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/promote.webp'),
      animationDarkUrl: getAssetsFile('webp/promote_dark.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Research',
      sub: '用户调研',
      divide: true,
      text: '专业用户研究平台，深度挖掘需求，为设计决策提供依据。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        pcUrl: researchUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/66_000_iSpt.webp'),
      animationDarkUrl: getAssetsFile('webp/6_000_iSpt.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Web',
      sub: '智能网页',
      divide: true,
      text: '精品网站模板随心选，一键套用即刻上线，专业、智能、快捷。',
      experience: {
        btnText: '敬请期待'
        // iconUrl: getAssetsFile('images/arrow_white.png'),
        // iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        // pcUrl: editorUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/editor.webp'),
      animationDarkUrl: getAssetsFile('webp/editor_dark.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Inspiration',
      sub: '创意素材',
      divide: true,
      text: '集团全品牌设计素材库，分类清晰一键调用，提升创作效率与品质。',
      experience: {
        btnText: '敬请期待'
        // iconUrl: getAssetsFile('images/arrow_white.png'),
        // iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        // pcUrl: editorUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/55_000_iSpt.webp'),
      animationDarkUrl: getAssetsFile('webp/5_000_iSpt.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Vision',
      sub: '3D设计技术',
      divide: true,
      text: '3D AR虚拟试驾体验，真实还原驾驶感受，随时随地畅享沉浸式看车。',
      experience: {
        btnText: '敬请期待'
        // iconUrl: getAssetsFile('images/arrow_white.png'),
        // iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        // pcUrl: editorUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/77_000_iSpt.webp'),
      animationDarkUrl: getAssetsFile('webp/7_000_iSpt.webp')
    }
  },
  {
    header: {
      main: 'Fuse.Research',
      sub: '提交需求',
      divide: true,
      text: '专业用户研究平台，深度挖掘需求，为设计决策提供依据。',
      experience: {
        btnText: '立即体验',
        iconUrl: getAssetsFile('images/arrow_white.png'),
        iconBlackUrl: getAssetsFile('images/arrow_black.png'),
        pcUrl: researchUrl
      }
    },
    footer: {
      animationUrl: getAssetsFile('webp/66_000_iSpt.webp'),
      animationDarkUrl: getAssetsFile('webp/6_000_iSpt.webp')
    }
  }
  // {
  //   header: {
  //     main: 'Fuse.Research',
  //     sub: '业务组件',
  //     divide: true,
  //     text: '专业用户研究平台，深度挖掘需求，为设计决策提供依据。',
  //     experience: {
  //       btnText: '立即体验',
  //       iconUrl: getAssetsFile('images/arrow_white.png'),
  //       iconBlackUrl: getAssetsFile('images/arrow_black.png'),
  //       pcUrl: researchUrl
  //     }
  //   },
  //   footer: {
  //     animationUrl: getAssetsFile('webp/66_000_iSpt.webp'),
  //     animationDarkUrl: getAssetsFile('webp/6_000_iSpt.webp')
  //   }
  // },
]

const explainWords = '行业领先的设计解决方案提供者'
const fuseFunctionWords =
  'Fuse.为前端研发人员提供工具与组件，加速产品开发，提升效能。为运营设计师一站式提供素材，避免繁琐操作，提高效率。助力运营业务方整合功能、调配资源，高效开展活动。协助产品业务方轻松完成自定义换肤，降低技术门槛。致力于为不同角色提供高效赋能，解决工作痛点，推动业务提升。'
export { toolsList, fuseFunctionWords, explainWords }
