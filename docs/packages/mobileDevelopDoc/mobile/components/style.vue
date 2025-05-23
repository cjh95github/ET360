<template>
  <van-nav-bar title="style" />
  <div class="h2">文字省略</div>
  <div class="wrapper">
    <!-- 最多显示一行 -->
    <div class="van-ellipsis">
      这是一段最多显示一行的文字，多余的内容会被省略,这是一段最多显示一行的文字，多余的内容会被省略
    </div>
    <br />
    <!-- 最多显示两行 -->
    <div class="van-multi-ellipsis--l2">
      这是一段最多显示两行的文字，多余的内容会被省略,这是一段最多显示两行的文字，多余的内容会被省略这是一段最多显示两行的文字，多余的内容会被省略
    </div>
    <br />
    <!-- 最多显示三行 -->
    <div class="van-multi-ellipsis--l3">
      这是一段最多显示三行的文字，多余的内容会被省略,这是一段最多显示三行的文字，多余的内容会被省略,这是一段最多显示三行的文字，多余的内容会被省略,这是一段最多显示三行的文字，多余的内容会被省略
    </div>
  </div>

  <div class="h2">1px边框</div>
  <div class="wrapper">
    <!-- 全边框 -->
    <div class="van-hairline--surround" style="height: 40px; background: white"></div>
  </div>

  <div class="h2">动画</div>

  <van-cell title="fade" is-link @click="visible1 = !visible1" />
  <van-cell title="Slide Up" is-link @click="visible2 = !visible2" />
  <van-cell title="Slide Down" is-link @click="visible3 = !visible3" />
  <van-cell title="Slide Left" is-link @click="visible4 = !visible4" />
  <van-cell title="Slide Right" is-link @click="visible5 = !visible5" />

  <!-- 淡入 -->
  <transition name="van-fade">
    <div class="animate" v-show="visible1">Fade</div>
  </transition>

  <!-- 上滑进入 -->
  <transition name="van-slide-up">
    <div class="animate" v-show="visible2">Slide Up</div>
  </transition>

  <!-- 下滑进入 -->
  <transition name="van-slide-down">
    <div class="animate" v-show="visible3">Slide Down</div>
  </transition>

  <!-- 左滑进入 -->
  <transition name="van-slide-left">
    <div class="animate" v-show="visible4">Slide Left</div>
  </transition>

  <!-- 右滑进入 -->
  <transition name="van-slide-right">
    <div class="animate" v-show="visible5">Slide Right</div>
  </transition>
</template>

<script setup>
import { ref } from 'vue'

const visible1 = ref(false)
const visible2 = ref(false)
const visible3 = ref(false)
const visible4 = ref(false)
const visible5 = ref(false)
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}

.animate {
  width: 100px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  background: #1989fa;
  color: white;
  border-radius: 4px;
  position: absolute;
  top: 50%;
  left: calc(50% - 40px);
}
</style>
