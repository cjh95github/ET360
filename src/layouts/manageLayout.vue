<script setup>
import { RouterView, useRouter, useRoute } from 'vue-router'
import { ref, computed, h } from 'vue'
import { Layout, Menu } from 'ant-design-vue'
import { UserOutlined, LaptopOutlined, NotificationOutlined } from '@ant-design/icons-vue'
const router = useRouter()
const route = useRoute()
const { Header, Sider, Content } = Layout
const showLayout = computed(() => !route.query.hideMenu)

const menuItems = ref([
  {
    key: '1',
    icon: () => h(UserOutlined), // 用h函数替代JSX
    label: '组件管理',
    children: [
      {
        key: '1-1',
        label: '组件复用大盘',
        path: '/compReuseOverview'
      }
    ]
  },
  {
    key: '2',
    icon: () => h(LaptopOutlined),
    label: '用户研究管理',
    children: [
      {
        key: '2-1',
        label: '问卷配置',
        path: '/createQuestion'
      }
    ]
  },
  {
    key: '3',
    icon: () => h(NotificationOutlined),
    label: '埋点中心',
    children: [
      {
        key: '3-1',
        label: '埋点统计',
        path: '/buriedPoint'
      }
    ]
  }
])
const onMenuClick = (e) => {
  console.log('Menu item clicked:', e)
  if (e.item.path) {
    router.push({ path: e.item.path })
  }
}
</script>

<template>
  <template v-if="showLayout">
    <Layout style="min-height: 100vh; min-width: 1440px">
      <Header
        style="
          background: #001529;
          color: white;
          padding: 0 20px;
          display: flex;
          align-items: center;
        "
      >
        <div style="color: white; font-size: 20px; font-weight: bold">Fuse体验管理平台</div>
      </Header>
      <Layout>
        <Sider width="200" style="background: #fff">
          <Menu
            @click="onMenuClick"
            :items="menuItems"
            mode="inline"
            defaultSelectedKeys="['1']"
            style="height: 100%; border-right: 0"
          />
        </Sider>
        <Layout style="padding: 24px">
          <Content style="min-height: 280px">
            <RouterView />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  </template>
  <template v-else>
    <Layout style="padding: 24px">
      <Content style="min-height: 280px">
        <RouterView />
      </Content>
    </Layout>
  </template>
</template>

<style scoped lang="scss"></style>
