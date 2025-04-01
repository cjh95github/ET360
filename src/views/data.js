import { getAssetsFile } from '@/utils/util.js'
const HOST_URL = import.meta.env.VITE_HOST_URL
const isDev = process.env.NODE_ENV === 'development'
const designUrl = isDev ? `${HOST_URL}/vitePress/developDoc` : `${HOST_URL}/vitePress/developDoc`
const skinUrl = isDev ? `${HOST_URL}/themeConfigPage` : `${HOST_URL}/themeConfigPage`
const editorUrl = isDev ? `${HOST_URL}/bannerEditor/#` : `${HOST_URL}/bannerEditor/#`

const toolsList = [
  {
    header: {
      main: 'Fuse.Design',
      sub: '设计研发组件',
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
      sub: '一键换肤平台',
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
  // {
  //   header: {
  //     main: 'Fuse.Promote',
  //     sub: '活动运营平台',
  //     divide: true,
  //     text: '智能便捷的模板体系，一键精准投放运营目标人群，降本增效。',
  //     experience: {
  //       btnText: '敬请期待'
  //       // iconUrl: getAssetsFile('images/arrow_white.png'),
  //       // iconBlackUrl: getAssetsFile('images/arrow_black.png')
  //     }
  //   },
  //   footer: {
  //     animationUrl: getAssetsFile('webp/promote.webp'),
  //     animationDarkUrl: getAssetsFile('webp/promote_dark.webp')
  //   }
  // },
  {
    header: {
      main: 'Fuse.Editor',
      sub: '创意素材生成器',
      divide: true,
      text: '利用CHERY AI，快速生成专业Banner，创意速成。',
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
  }
]

const explainWords = '行业领先的设计解决方案提供者'
const fuseFunctionWords =
  'Fuse.为前端研发人员提供工具与组件，加速产品开发，提升效能。为运营设计师一站式提供素材，避免繁琐操作，提高效率。助力运营业务方整合功能、调配资源，高效开展活动。协助产品业务方轻松完成自定义换肤，降低技术门槛。致力于为不同角色提供高效赋能，解决工作痛点，推动业务提升。'
export { toolsList, fuseFunctionWords, explainWords }
