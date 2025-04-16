<script setup>
import { Dropdown, Menu } from 'ant-design-vue'
import { useRoute, useRouter, withBase } from 'vitepress'
import { computed } from 'vue'

const items = [
  {
    label: 'PC端设计规范',
    key: 0,
    url: '/designDoc/'
  },
  {
    label: '移动端设计规范',
    key: 1,
    url: '/mobileDoc/'
  },
  {
    label: '大屏设计规范',
    key: 2,
    url: '/screenDoc/'
  },
  { label: '资源', key: 3, url: '/resourceDoc/resource' }
]
const developItems = [
  {
    label: 'PC端组件开发',
    key: 3,
    url: '/developDoc/'
  },
  {
    label: '移动端组件开发',
    disabled: true,
    key: 4,
    url: '/developDoc/'
  },
  {
    label: '大屏组件开发',
    disabled: true,
    key: 5,
    url: '/developDoc/'
  }
]
const router = useRouter()
const route = useRoute()
const menuClick = (val) => {
  const { url } = val.item.originItemValue
  router.go(withBase(url))
}
const matched = computed(() => {
  return items.find((item) => route.path.includes(item.url.replace(/\/$/, '')))
})
const developMatched = computed(() => {
  return developItems.find((item) => route.path.includes(item.url.replace(/\/$/, '')))
})
const title = computed(() => {
  const matchedItem = items.find((item) => route.path.includes(item.url.replace(/\/$/, '')))
  return matchedItem ? matchedItem.label : '组件规范'
})
const developTitle = computed(() => {
  const matchedItem = developItems.find((item) => route.path.includes(item.url.replace(/\/$/, '')))
  return matchedItem ? matchedItem.label : '研发组件'
})
const computedItems = computed(() => {
  const matchedItem = items.find((item) => route.path.includes(item.url.replace(/\/$/, '')))
  return matchedItem ? items : developItems
})
</script>

<template>
  <div style="display: flex">
    <Dropdown>
      <button class="button">
        <span class="text" :class="[matched ? 'active' : '']">
          <span>设计规范</span>
          <span class="vpi-chevron-down text-icon"></span>
        </span>
      </button>
      <template #overlay>
        <Menu @click="menuClick" :items="items"> </Menu>
      </template>
    </Dropdown>
    <Dropdown>
      <button class="button">
        <span class="text" :class="[developMatched ? 'active' : '']">
          <span>开发组件</span>
          <span class="vpi-chevron-down text-icon"></span>
        </span>
      </button>
      <template #overlay>
        <Menu @click="menuClick" :items="developItems"> </Menu>
      </template>
    </Dropdown>
  </div>
</template>

<style scoped>
.fuse-nav-list {
  display: flex;
  align-items: center;
  justify-content: center;
}
@media screen and (max-width: 768px) {
  .fuse-nav-list {
    display: block;
  }
  .fuse-nav-item {
    border-bottom: 1px solid #e8e8e8;
  }
}
.fuse-nav-item {
  cursor: pointer;
  line-height: var(--vp-nav-height);
  padding: 0 12px;
}
.fuse-nav-item:hover {
  color: #176bf8;
}
.text-icon {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E");
  pointer-events: auto;
  margin-left: 4px;
  font-size: 14px;
  mask: var(--icon) no-repeat;
  mask-size: 100% 100%;
  transform: rotate(90deg);
  background-color: currentColor;
  color: inherit;
  width: 1em;
  height: 1em;
}
.button {
  display: flex;
  align-items: center;
  padding: 0 12px;
  height: var(--vp-nav-height);
  color: var(--vp-c-text-1);
  transition: color 0.5s;
}
.text {
  display: flex;
  align-items: center;
  line-height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;

  transition: color 0.25s;
}
.active {
  color: var(--vp-c-brand-1);
}
</style>
