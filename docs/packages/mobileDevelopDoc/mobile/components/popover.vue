<template>
  <van-nav-bar title="popover" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-space>
      <van-popover v-model:show="showPopover" :actions="actions" @select="onSelect">
        <template #reference>
          <van-button type="primary">浅色风格</van-button>
        </template>
      </van-popover>
      <van-popover v-model:show="showPopover1" theme="dark" :actions="actions">
        <template #reference>
          <van-button type="primary">深色风格</van-button>
        </template>
      </van-popover>
    </van-space>
  </div>

  <div class="h2">排列方向</div>
  <div class="wrapper">
    <van-space>
      <van-popover
        v-model:show="showPopover2"
        :actions="actions"
        actions-direction="horizontal"
        placement="bottom-start"
      >
        <template #reference>
          <van-button type="primary">水平排列</van-button>
        </template>
      </van-popover>
      <van-popover v-model:show="showPopover3" :actions="actions" actions-direction="vertical">
        <template #reference>
          <van-button type="primary">垂直排列</van-button>
        </template>
      </van-popover>
    </van-space>
  </div>
  <!-- top           # 顶部中间位置
top-start     # 顶部左侧位置
top-end       # 顶部右侧位置
left          # 左侧中间位置
left-start    # 左侧上方位置
left-end      # 左侧下方位置
right         # 右侧中间位置
right-start   # 右侧上方位置
right-end     # 右侧下方位置
bottom        # 底部中间位置
bottom-start  # 底部左侧位置
bottom-end    # 底部右侧位置 -->
  <div class="h2">弹出位置</div>
  <div class="wrapper">
    <van-space wrap>
      <van-popover v-model:show="showPopover4" :actions="[{ text: 'top' }]" placement="top">
        <template #reference>
          <van-button type="primary">top</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover5"
        :actions="[{ text: 'top-start' }]"
        placement="top-start"
      >
        <template #reference>
          <van-button type="primary">top-start</van-button>
        </template>
      </van-popover>
      <van-popover v-model:show="showPopover6" :actions="[{ text: 'top-end' }]" placement="top-end">
        <template #reference>
          <van-button type="primary">top-end</van-button>
        </template>
      </van-popover>
      <van-popover v-model:show="showPopover7" :actions="[{ text: 'left' }]" placement="left">
        <template #reference>
          <van-button type="primary">left</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover8"
        :actions="[{ text: 'left-start' }]"
        placement="left-start"
      >
        <template #reference>
          <van-button type="primary">left-start</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover9"
        :actions="[{ text: 'left-end' }]"
        placement="left-end"
      >
        <template #reference>
          <van-button type="primary">left-end</van-button>
        </template>
      </van-popover>
      <van-popover v-model:show="showPopover10" :actions="[{ text: 'right' }]" placement="right">
        <template #reference>
          <van-button type="primary">right</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover11"
        :actions="[{ text: 'right-start' }]"
        placement="right-start"
      >
        <template #reference>
          <van-button type="primary">right-start</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover12"
        :actions="[{ text: 'right-end' }]"
        placement="right-end"
      >
        <template #reference>
          <van-button type="primary">right-end</van-button>
        </template>
      </van-popover>
      <van-popover v-model:show="showPopover13" :actions="[{ text: 'bottom' }]" placement="bottom">
        <template #reference>
          <van-button type="primary">bottom</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover14"
        :actions="[{ text: 'bottom-start' }]"
        placement="bottom-start"
      >
        <template #reference>
          <van-button type="primary">bottom-start</van-button>
        </template>
      </van-popover>
      <van-popover
        v-model:show="showPopover15"
        :actions="[{ text: 'bottom-end' }]"
        placement="bottom-end"
      >
        <template #reference>
          <van-button type="primary">bottom-end</van-button>
        </template>
      </van-popover>
    </van-space>
  </div>

  <div class="h2">选项配置</div>
  <div class="wrapper">
    <van-space>
      <van-popover v-model:show="showPopover16" :actions="actions1" placement="right">
        <template #reference>
          <van-button type="primary">展示图标</van-button>
        </template>
      </van-popover>

      <van-popover v-model:show="showPopover17" :actions="actions3" placement="right">
        <template #reference>
          <van-button type="primary">禁用选项</van-button>
        </template>
      </van-popover>
    </van-space>
  </div>

  <div class="h2">自定义内容</div>
  <div class="wrapper">
    <van-popover v-model:show="showPopover18" placement="bottom-start">
      <van-grid square clickable :border="false" column-num="3" style="width: 240px">
        <van-grid-item
          v-for="i in 6"
          :key="i"
          text="选项"
          icon="photo-o"
          @click="showPopover18 = false"
        />
      </van-grid>
      <template #reference>
        <van-button type="primary">自定义内容</van-button>
      </template>
    </van-popover>
  </div>

  <div class="h2">非受控模式</div>
  <div class="wrapper">
    <van-popover :actions="actions" placement="top-start" @select="onSelect">
      <template #reference>
        <van-button type="primary">非受控模式</van-button>
      </template>
    </van-popover>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showPopover = ref(false)

// 通过 actions 属性来定义菜单选项
const actions = [{ text: '选项一' }, { text: '选项二' }, { text: '选项三' }]
const onSelect = (action) => showToast(action.text)

const showPopover1 = ref(false)

const showPopover2 = ref(false)

const showPopover3 = ref(false)

const showPopover4 = ref(false)

const showPopover5 = ref(false)

const showPopover6 = ref(false)

const showPopover7 = ref(false)

const showPopover8 = ref(false)

const showPopover9 = ref(false)

const showPopover10 = ref(false)

const showPopover11 = ref(false)

const showPopover12 = ref(false)

const showPopover13 = ref(false)

const showPopover14 = ref(false)

const showPopover15 = ref(false)

const showPopover16 = ref(false)

const actions1 = [
  { text: '选项一', icon: 'add-o' },
  { text: '选项二', icon: 'music-o' },
  { text: '选项三', icon: 'more-o' }
]

const showPopover17 = ref(false)
const actions3 = [
  { text: '选项一', disabled: true },
  { text: '选项二', disabled: true },
  { text: '选项三' }
]

const showPopover18 = ref(false)
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
