<template>
  <van-nav-bar title="passwordInput" />
  <div class="h2">基础用法</div>
  <!-- 密码输入框 -->
  <van-password-input :value="value" :focused="showKeyboard" @focus="openKeyboard(1)" />
  <!-- 数字键盘 -->
  <van-number-keyboard :maxlength="6" v-model="value" :show="showKeyboard" @blur="showKeyboard = false" />

  <div class="h2">自定义长度</div>
  <van-password-input
    :value="value1"
    :length="4"
    :focused="showKeyboard1"
    @focus="openKeyboard(2)"
  />
  <van-number-keyboard :maxlength="4" v-model="value1" :show="showKeyboard1" @blur="showKeyboard1 = false" />

  <div class="h2">格子间距</div>
  <van-password-input
    :value="value2"
    :gutter="10"
    :focused="showKeyboard2"
    @focus="openKeyboard(3)"
  />
  <van-number-keyboard :maxlength="6" v-model="value2" :show="showKeyboard2" @blur="showKeyboard2 = false" />

  <div class="h2">明文展示</div>
  <van-password-input
    :value="value3"
    :mask="false"
    :focused="showKeyboard3"
    @focus="openKeyboard(4)"
  />
  <van-number-keyboard :maxlength="6" v-model="value3" :show="showKeyboard3" @blur="showKeyboard3 = false" />

  <div class="h2">提示信息</div>
  <van-password-input
    :value="value4"
    info="密码为 6 位数字"
    :error-info="errorInfo"
    :focused="showKeyboard4"
    @focus="openKeyboard(5)"
  />
  <van-number-keyboard :maxlength="6" v-model="value4" :show="showKeyboard4" @blur="showKeyboard4 = false" />
  <div style="height: 300px"></div>
</template>
<script setup>
import { ref, watch } from 'vue'

const value = ref('123')
const showKeyboard = ref(true)

const value1 = ref('123')
const showKeyboard1 = ref(false)

const value2 = ref('123')
const showKeyboard2 = ref(false)

const value3 = ref('123')
const showKeyboard3 = ref(false)

const value4 = ref('123')
const errorInfo = ref('')
const showKeyboard4 = ref(false)

watch(value4, (newVal) => {
  if (newVal.length === 6 && newVal !== '123456') {
    errorInfo.value = '密码错误'
  } else {
    errorInfo.value = ''
  }
})

const openKeyboard = (index) => {
  showKeyboard.value = false
  showKeyboard1.value = false
  showKeyboard2.value = false
  showKeyboard3.value = false
  showKeyboard4.value = false
  switch (index) {
    case 1:
      showKeyboard.value = true
      break
    case 2:
      showKeyboard1.value = true
      break
    case 3:
      showKeyboard2.value = true
      break
    case 4:
      showKeyboard3.value = true
      break
    case 5:
      showKeyboard4.value = true
      break
  }
}
</script>

<style scoped lang="scss">
:deep(.van-password-input__security) {
  margin: 0;
  padding: 0;
  li {
    margin: 0;
  }
}
:deep(.van-number-keyboard__header) {
  .van-number-keyboard__title {
    margin: 0;
  }
}
</style>
