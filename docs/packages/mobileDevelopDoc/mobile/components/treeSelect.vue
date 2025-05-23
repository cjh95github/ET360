<template>
  <van-nav-bar title="treeSelect" />

  <div class="h2">单选模式</div>
  <van-tree-select
    v-model:active-id="activeId"
    v-model:main-active-index="activeIndex"
    :items="items"
  />

  <div class="h2">多选模式</div>
  <van-tree-select
    v-model:active-id="activeIds"
    v-model:main-active-index="activeIndex1"
    :items="items"
  />

  <div class="h2">自定义内容</div>
  <van-tree-select v-model:main-active-index="activeIndex2" height="55vw" :items="items1">
    <template #content>
      <van-image
        v-if="activeIndex2 === 0"
        src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg"
      />
      <van-image
        v-if="activeIndex2 === 1"
        src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg"
      />
    </template>
  </van-tree-select>

  <div class="h2">徽标提示</div>
  <van-tree-select v-model:main-active-index="activeIndex3" height="55vw" :items="items2" />
</template>
<script setup>
import { ref } from 'vue'
const activeId = ref(1)
const activeIndex = ref(0)
const items = [
  {
    text: '浙江',
    children: [
      { text: '杭州', id: 1 },
      { text: '温州', id: 2 },
      { text: '宁波', id: 3, disabled: true }
    ]
  },
  {
    text: '江苏',
    children: [
      { text: '南京', id: 4 },
      { text: '无锡', id: 5 },
      { text: '徐州', id: 6 }
    ]
  },
  { text: '福建', disabled: true }
]

const activeIds = ref([1, 2])
const activeIndex1 = ref(0)

const items1 = [{ text: '分组1' }, { text: '分组2' }]

const activeIndex2 = ref(0)

const activeIndex3 = ref(0)

const items2 = [
  {
    text: '浙江',
    children: [
      { text: '杭州', id: 1 },
      { text: '温州', id: 2 },
      { text: '宁波', id: 3, disabled: true }
    ],
    dot: true
  },
  {
    text: '江苏',
    children: [
      { text: '南京', id: 4 },
      { text: '无锡', id: 5 },
      { text: '徐州', id: 6 }
    ],
    badge: 5
  }
]
</script>
