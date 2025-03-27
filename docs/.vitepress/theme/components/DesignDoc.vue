<script setup>
import { Dropdown, Menu } from 'ant-design-vue'
import { useRoute, useRouter, withBase } from 'vitepress'
import { computed } from 'vue'

const items = [
  {
    label: 'PC端规范',
    key: '1',
    url: '/designDoc/'
  },
  {
    label: '移动端规范',
    key: '2',
    url: '/mobileDoc/'
  },
  {
    label: '大屏规范',
    key: '3',
    url: '/screenDoc/'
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
const title = computed(() => {
  const matchedItem = items.find((item) => route.path.includes(item.url.replace(/\/$/, '')))
  return matchedItem ? matchedItem.label : 'PC端规范'
})
</script>

<template>
  <Dropdown>
    <button class="button">
      <span class="text" :class="[matched ? 'active' : '']">
        <span>{{ title }}</span>
        <span class="vpi-chevron-down text-icon"></span>
      </span>
    </button>
    <template #overlay>
      <Menu @click="menuClick" :items="items"> </Menu>
    </template>
  </Dropdown>
</template>

<style scoped>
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
