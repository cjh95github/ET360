<template>
  <van-nav-bar title="collapse" />

  <div class="h2">基础用法</div>
  <van-collapse v-model="activeNames">
    <van-collapse-item title="标题1" name="1">
      代码是写出来给人看的，附带能在机器上运行。
    </van-collapse-item>
    <van-collapse-item title="标题2" name="2">
      技术无非就是那些开发它的人的共同灵魂。
    </van-collapse-item>
    <van-collapse-item title="标题3" name="3">
      在代码阅读过程中人们说脏话的频率是衡量代码质量的唯一标准。
    </van-collapse-item>
  </van-collapse>

  <div class="h2">手风琴</div>
  <van-collapse v-model="activeName1" accordion>
    <van-collapse-item title="标题1" name="1">
      代码是写出来给人看的，附带能在机器上运行。
    </van-collapse-item>
    <van-collapse-item title="标题2" name="2">
      技术无非就是那些开发它的人的共同灵魂。
    </van-collapse-item>
    <van-collapse-item title="标题3" name="3">
      在代码阅读过程中人们说脏话的频率是衡量代码质量的唯一标准。
    </van-collapse-item>
  </van-collapse>

  <div class="h2">禁用状态</div>
  <van-collapse v-model="activeNames2">
    <van-collapse-item title="标题1" name="1">
      代码是写出来给人看的，附带能在机器上运行。
    </van-collapse-item>
    <van-collapse-item title="标题2" name="2" disabled>
      技术无非就是那些开发它的人的共同灵魂。
    </van-collapse-item>
    <van-collapse-item title="标题3" name="3" disabled>
      在代码阅读过程中人们说脏话的频率是衡量代码质量的唯一标准。
    </van-collapse-item>
  </van-collapse>

  <div class="h2">自定义标题内容</div>
  <van-collapse v-model="activeNames3">
    <van-collapse-item name="1">
      <template #title>
        <div>标题1 <van-icon name="question-o" /></div>
      </template>
      代码是写出来给人看的，附带能在机器上运行。
    </van-collapse-item>
    <van-collapse-item title="标题2" name="2" icon="shop-o">
      技术无非就是那些开发它的人的共同灵魂。
    </van-collapse-item>
  </van-collapse>

  <div class="h2">全部展开与全部切换</div>
  <van-collapse v-model="activeNames4" ref="collapse">
    <van-collapse-item title="标题1" name="1">
      代码是写出来给人看的，附带能在机器上运行。
    </van-collapse-item>
    <van-collapse-item title="标题2" name="2">
      技术无非就是那些开发它的人的共同灵魂。
    </van-collapse-item>
    <van-collapse-item title="标题3" name="3">
      在代码阅读过程中人们说脏话的频率是衡量代码质量的唯一标准。
    </van-collapse-item>
  </van-collapse>

  <div class="wrapper">
    <van-space>
      <van-button type="primary" @click="openAll">全部展开</van-button>
      <van-button type="primary" @click="toggleAll">全部切换</van-button>
    </van-space>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeNames = ref(['1'])

const activeName1 = ref('1')

const activeNames2 = ref(['1'])

const activeNames3 = ref(['1'])

const activeNames4 = ref(['1'])
const collapse = ref(null)

const openAll = () => {
  collapse.value.toggleAll(true)
}
const toggleAll = () => {
  collapse.value.toggleAll()
}
</script>
<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
