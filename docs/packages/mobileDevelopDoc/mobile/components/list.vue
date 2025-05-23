<template>
  <van-nav-bar title="list" />

  <van-tabs v-model:active="active">
    <van-tab title="基础用法">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <van-cell v-for="item in list" :key="item" :title="item" />
      </van-list>
    </van-tab>
    <van-tab title="错误提示">
      <van-list
        v-model:loading="loading1"
        v-model:error="error"
        error-text="请求失败，点击重新加载"
        @load="onLoad1"
      >
        <van-cell v-for="item in list1" :key="item" :title="item" />
      </van-list>
    </van-tab>
    <van-tab title="下拉刷新">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-list
          v-model:loading="loading2"
          :finished="finished2"
          finished-text="没有更多了"
          @load="onLoad2"
        >
          <van-cell v-for="item in list2" :key="item" :title="item" />
        </van-list>
      </van-pull-refresh>
    </van-tab>
  </van-tabs>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(0)

const list = ref([])
const loading = ref(false)
const finished = ref(false)

const onLoad = () => {
  // 异步更新数据
  // setTimeout 仅做示例，真实场景中一般为 ajax 请求
  setTimeout(() => {
    for (let i = 0; i < 10; i++) {
      list.value.push(list.value.length + 1)
    }

    // 加载状态结束
    loading.value = false

    // 数据全部加载完成
    if (list.value.length >= 40) {
      finished.value = true
    }
  }, 1000)
}

const list1 = ref([])
const error = ref(false)
const loading1 = ref(false)
const onLoad1 = () => {
  setTimeout(() => {
    loading1.value = false
    error.value = true
  }, 2000)
}

const list2 = ref([])
const loading2 = ref(false)
const finished2 = ref(false)
const refreshing = ref(false)

const onLoad2 = () => {
  setTimeout(() => {
    if (refreshing.value) {
      list2.value = []
      refreshing.value = false
    }

    for (let i = 0; i < 10; i++) {
      list2.value.push(list2.value.length + 1)
    }
    loading2.value = false

    if (list2.value.length >= 40) {
      finished2.value = true
    }
  }, 1000)
}

const onRefresh = () => {
  // 清空列表数据
  finished2.value = false

  // 重新加载数据
  // 将 loading 设置为 true，表示处于加载状态
  loading2.value = true
  onLoad2()
}
</script>
