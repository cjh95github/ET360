const VITE_HOST_URL = import.meta.env.VITE_HOST_URL
const isDev = process.env.NODE_ENV === 'development'
const HOST_URL = import.meta.env.VITE_HOST_URL

// 头部数据
const headerList = [
  {
    title: '提交需求',
    url: '/requirementPage',
    disable: false,
    alertInfo: '敬请期待'
  },
  {
    title: '设计组件',
    url: `${VITE_HOST_URL}/vitePress/designDoc`,
    disable: false
  },
  // {
  //   title: '研发资产',
  //   url: isDev ? `${VITE_HOST_URL}/vitePress/developDoc` : `${VITE_HOST_URL}/vitePress/developDoc`,
  //   disable: false
  // },
  {
    title: '换肤平台',
    url: `${VITE_HOST_URL}/themeConfigPage`,
    // disable: true,
    alertInfo: '移动端暂不支持查看'
  },
  // {
  //   title: '运营推广',
  //   url: isDev ? '' : '',
  //   disable: true,
  //   alertInfo: '敬请期待'
  // },
  {
    title: '创意设计',
    url: `${VITE_HOST_URL}/fuseEditor`,
    disable: false,
    alertInfo: '敬请期待'
  },
  {
    title: '3D设计技术',
    url: '/3DCar',
    disable: false,
    alertInfo: '敬请期待'
  },
  {
    title: '用户调研',
    url: `${VITE_HOST_URL}/fuseResearch`,
    disable: false,
    alertInfo: '敬请期待'
  },
  {
    title: '智能网页',
    url: ``,
    disable: true,
    alertInfo: '敬请期待'
  },
  {
    title: '创意素材',
    url: ``,
    disable: true,
    alertInfo: '敬请期待'
  }
  // {
  //   title: '业务组件',
  //   url: `${VITE_HOST_URL}/businessCompTest`,
  //   disable: false,
  //   alertInfo: '敬请期待'
  // },
]

//底部数据

//设计
const pricipleUrl = isDev
  ? `${HOST_URL}/vitePress/designDoc/border.html`
  : `${HOST_URL}/vitePress/designDoc/border.html`
const formatUrl = isDev ? `${HOST_URL}/vitePress/designDoc/` : `${HOST_URL}/vitePress/designDoc/`

//生态产品
const designUrl = isDev ? `${HOST_URL}/vitePress/developDoc` : `${HOST_URL}/vitePress/developDoc`
const skinUrl = isDev ? `${HOST_URL}/themeConfigPage` : `${HOST_URL}/themeConfigPage`
const editorUrl = isDev ? `${HOST_URL}/fuseEditor` : `${HOST_URL}/fuseEditor`

//资源
const web_mastergo_url = isDev
  ? 'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701'
  : 'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701'
const mobile_mastergo_url = isDev
  ? 'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705'
  : 'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705'
const icon_mastergo_url = isDev
  ? 'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308'
  : 'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308'

const footerList = [
  {
    mainTitle: '设计',
    subTitleList: [
      {
        title: '设计原则',
        url: pricipleUrl
      },
      {
        title: '设计规范',
        url: formatUrl
      }
    ]
  },
  {
    mainTitle: '生态产品',
    subTitleList: [
      {
        title: 'Fuse.Design',
        url: designUrl,
        disable: false
      },
      {
        title: 'Fuse.Skin',
        url: skinUrl,
        // disable: true,
        alertInfo: '移动端暂不支持查看'
      },
      // {
      //   title: 'Fues.Promote',
      //   // disable: true,
      //   alertInfo: '敬请期待'
      // },
      {
        title: 'Fues.Editor',
        url: editorUrl,
        disable: false,
        alertInfo: '敬请期待'
      }
    ]
  },
  {
    mainTitle: '资源',
    subTitleList: [
      {
        title: 'Web 组件库 MasterGo资源',
        url: web_mastergo_url
      },
      {
        title: 'Mobile 组件库 MasterGo资源',
        url: mobile_mastergo_url
      },
      {
        title: '图标 MasterGo资源',
        url: icon_mastergo_url
      }
    ]
  }
]

export { headerList, footerList }
