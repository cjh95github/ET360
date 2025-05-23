<template>
  <van-nav-bar title="numberKeyboard" />
  <div class="h2"></div>
  <van-cell is-link @touchstart.stop="openKeyboard(1)" title="弹出默认键盘"></van-cell>
  <van-number-keyboard :show="show" @blur="openKeyboard(1)" @input="onInput" @delete="onDelete" />

  <van-cell is-link @touchstart.stop="openKeyboard(2)" title="弹出带右侧栏的键盘"></van-cell>
  <van-number-keyboard
    :show="show1"
    theme="custom"
    extra-key="."
    close-button-text="完成"
    @blur="show1 = false"
    @input="onInput"
    @delete="onDelete"
  />

  <van-cell is-link @touchstart.stop="openKeyboard(3)" title="弹出身份证号键盘"></van-cell>
  <van-number-keyboard
    :show="show2"
    extra-key="X"
    close-button-text="完成"
    @blur="show2 = false"
    @input="onInput"
    @delete="onDelete"
  />

  <van-cell is-link @touchstart.stop="openKeyboard(4)" title="弹出带标题的键盘"></van-cell>
  <van-number-keyboard
    :show="show3"
    title="键盘标题"
    extra-key="."
    close-button-text="完成"
    @blur="show3 = false"
    @input="onInput"
    @delete="onDelete"
  />

  <van-cell is-link @touchstart.stop="openKeyboard(5)" title="弹出配置多个按键的键盘"></van-cell>
  <van-number-keyboard
    :show="show4"
    theme="custom"
    :extra-key="['00', '.']"
    close-button-text="完成"
    @blur="show4 = false"
    @input="onInput"
    @delete="onDelete"
  />

  <van-cell is-link @touchstart.stop="openKeyboard(6)" title="弹出配置随机数字的键盘"></van-cell>
  <van-number-keyboard
    :show="show5"
    random-key-order
    @blur="show5 = false"
    @input="onInput"
    @delete="onDelete"
  />

  <van-field label="双向绑定" v-model="value" readonly clickable @touchstart.stop="openKeyboard(7)" />
  <van-number-keyboard v-model="value" :show="show6" :maxlength="6" @blur="show6 = false" />
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const show = ref(false)
const onInput = (value) => showToast(value)
const onDelete = () => showToast('删除')

const show1 = ref(false)

const show2 = ref(false)

const show3 = ref(false)

const show4 = ref(false)

const show5 = ref(false)

const show6 = ref(false)

const value = ref('')

const openKeyboard = (sign) => {
  show.value = false
  show1.value = false
  show2.value = false
  show3.value = false
  show4.value = false
  show5.value = false
  show6.value = false
  switch (sign) {
    case 1:
      show.value = !show.value
      break
    case 2:
      show1.value = !show1.value
      break
    case 3:
      show2.value = !show2.value
      break
    case 4:
      show3.value = !show3.value
      break
    case 5:
      show4.value = !show4.value
      break
    case 6:
      show5.value = !show5.value
      break
    case 7:
      show6.value = !show6.value
      break;
    default:
      break;
  }
}
</script>
