<script setup>
import { FusedThemeConfig } from '@design-middle-center/fuse-design-vue'
import Layout from '@/layouts/layout.vue'
import ManageLayout from '@/layouts/manageLayout.vue'
import { ref, onMounted, nextTick, computed } from 'vue'
import { useRoute } from 'vue-router'
// import { initSDK, changeLocale } from '/chery-ui-sdk/chery-ui-sdk'
// const defaultData = {
//   colorPrimary: '#ff0000'
// }
// const data = ref(defaultData)
const route = useRoute()
console.log(route, 'ssssssss')
// 计算当前路由是否在特定数组中
const useManageLayout = computed(() => {
  return managePage.value.some((name) => route.path?.toString().includes(name))
})
const managePage = ref(['compReuseOverview', 'businessComp','buriedPoint','createQuestion'])
const theme = ref({})
onMounted(async () => {
  // initSDK(
  //   (val, isInit) => {
  //     if (isInit) {
  //       console.log(val, 'initSDK初始化回调=============')
  //       if (val) {
  //         theme.value = { ...theme.value, ...val }
  //       } else {
  //         const configObj = JSON.parse(localStorage.getItem('fuseDesignThemeConfig'))
  //         theme.value = { ...theme.value, ...{ token: configObj } }
  //       }
  //     } else {
  //       window.location.reload()
  //     }
  //   },
  //   {
  //     closeFontFamilyOption: false,
  //     bottom: '10%',
  //     allowDrag: false,
  //     domElement: '.leftContainer',
  //     left: '50%',
  //     closeDarkMode: false,
  //     closeBorderOption: false,
  //     closeFontOption: false,
  //     closeSizeOption: false,
  //     style: {
  //       marginRight: '10px'
  //     },
  //     systemName: 'odin_global'
  //   }
  // )
  // changeLocale('en')
  // window.FuseThemeSDK.initSDK((val, isInit) => {
  //   if (isInit) {
  //     console.log(val, 'initSDK初始化回调=============')
  //     if (val) {
  //       theme.value = { ...theme.value, ...val }
  //     } else {
  //       const configObj = JSON.parse(localStorage.getItem('fuseDesignThemeConfig'))
  //       theme.value = { ...theme.value, ...{ token: configObj } }
  //     }
  //   } else {
  //     window.location.reload()
  //   }
  // },
  // {
  //   closeFontFamilyOption: true,
  //   bottom: '10%',
  //   allowDrag: false,
  //   domElement: '.leftContainer',
  //   left: '50%',
  //   closeDarkMode: false,
  //   closeBorderOption: false,
  //   closeFontOption: false,
  //   closeSizeOption: false,
  //   style: {
  //     marginRight: '10px'
  //   },
  //   systemName: 'odin_global'
  // })
  // window.FuseThemeSDK.changeLocale('en')
  // window.FuseThemeSDK.initSDK((val) => {
  //   theme.value = { ...theme.value, ...val }
  // })
  // const API_HOST = import.meta.env.VITE_HOST_URL;
  // console.log(API_HOST, '获取当前路径================');
  // nextTick(() => {
  //   const script = document.createElement('script');
  //   script.src = `${API_HOST}/public/unity/Build/433fc06e22c5a0c77cc7e1f7e8435f17.loader.js`;
  //   document.head.appendChild(script);
  // })
})

const setluange = (luanage) => {
  changeLocale(luanage)
  // window.FuseThemeSDK.changeLocale(luanage)
}
</script>

<template>
  <!-- <div style="color:red;font-size: 30px;position: absolute;z-index: 10;top:30%" @click="setluange('zh')">切换语言中文</div>
  <div style="color:red;font-size: 30px;position: absolute;z-index: 10;top:40%" @click="setluange('en')">切换语言英文</div> -->
  <FusedThemeConfig
    :theme="{
      ...theme,
      token: { ...theme.token }
    }"
  >
    <component :is="useManageLayout ? ManageLayout : Layout" />
  </FusedThemeConfig>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
