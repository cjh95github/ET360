<template>
  <van-nav-bar title="cascader" />

  <div class="h2">基础用法</div>
  <van-field
    v-model="fieldValue"
    is-link
    readonly
    label="地区"
    placeholder="请选择所在地区"
    @click="show = true"
  />
  <van-popup v-model:show="show" round position="bottom">
    <van-cascader
      v-model="cascaderValue"
      title="请选择所在地区"
      :options="options"
      @close="show = false"
      @finish="onFinish"
    />
  </van-popup>

  <div class="h2">中国省市区数据</div>
  <van-field
    v-model="fieldValue1"
    is-link
    readonly
    label="地区"
    placeholder="请选择所在地区"
    @click="show1 = true"
  />
  <van-popup v-model:show="show1" round position="bottom">
    <van-cascader
      v-model="cascaderValue1"
      title="请选择所在地区"
      :options="options1"
      @close="show1 = false"
      @finish="onFinish1"
    />
  </van-popup>

  <div class="h2">自定义颜色</div>
  <van-field
    v-model="fieldValue2"
    is-link
    readonly
    label="地区"
    placeholder="请选择地区"
    @click="show2 = true"
  />
  <van-popup v-model:show="show2" round position="bottom">
    <van-cascader
      v-model="cascaderValue2"
      title="请选择所在地区"
      :options="options2"
      active-color="#ee0a24"
      @close="show2 = false"
      @finish="onFinish2"
    />
  </van-popup>

  <div class="h2">异步加载选项</div>
  <van-field
    v-model="fieldValue3"
    is-link
    readonly
    label="地区"
    placeholder="请选择地区"
    @click="show3 = true"
  />
  <van-popup v-model:show="show3" round position="bottom">
    <van-cascader
      v-model="cascaderValue3"
      title="请选择所在地区"
      :options="options3"
      @close="show3 = false"
      @change="onChange3"
      @finish="onFinish3"
    />
  </van-popup>

  <div class="h2">自定义字段名</div>
  <van-field
    v-model="fieldValue4"
    is-link
    readonly
    label="地区"
    placeholder="请选择地区"
    @click="show4 = true"
  />
  <van-popup v-model:show="show4" round position="bottom">
    <van-cascader
      v-model="code"
      title="请选择所在地区"
      :options="options4"
      :field-names="fieldNames"
      @finish="onFinish4"
    />
  </van-popup>

  <div class="h2">自定义选项上方内容</div>
  <van-field
    v-model="fieldValue5"
    is-link
    readonly
    label="地区"
    placeholder="请选择地区"
    @click="show5 = true"
  />
  <van-popup v-model:show="show5" round position="bottom">
    <van-cascader v-model="code1" title="请选择所在地区" :options="options5" @finish="onFinish5">
      <template #options-top="{ tabIndex }">
        <div class="current-level">当前为第 {{ tabIndex + 1 }} 级</div>
      </template>
    </van-cascader>
  </van-popup>
</template>
<script setup>
import { ref } from 'vue'
import { showLoadingToast, closeToast } from '@design-middle-center/fuse-design-mobile'
import { useCascaderAreaData } from '@design-middle-center/fuse-design-mobile/dataArea.js'

const show = ref(false)
const fieldValue = ref('')
const cascaderValue = ref('')
// 选项列表，children 代表子选项，支持多级嵌套
const options = [
  {
    text: '浙江省',
    value: '330000',
    children: [{ text: '杭州市', value: '330100' }]
  },
  {
    text: '江苏省',
    value: '320000',
    children: [{ text: '南京市', value: '320100' }]
  }
]
// 全部选项选择完毕后，会触发 finish 事件
const onFinish = ({ selectedOptions }) => {
  show.value = false
  fieldValue.value = selectedOptions.map((option) => option.text).join('/')
}

const show1 = ref(false)
const fieldValue1 = ref('')
const cascaderValue1 = ref('')
const options1 = useCascaderAreaData()
// 全部选项选择完毕后，会触发 finish 事件
const onFinish1 = ({ selectedOptions }) => {
  show1.value = false
  fieldValue1.value = selectedOptions.map((option) => option.text).join('/')
}

const show2 = ref(false)
const fieldValue2 = ref('')
const cascaderValue2 = ref('')
const options2 = [
  {
    text: '浙江省',
    value: '330000',
    children: [{ text: '杭州市', value: '330100' }]
  },
  {
    text: '江苏省',
    value: '320000',
    children: [{ text: '南京市', value: '320100' }]
  }
]
// 全部选项选择完毕后，会触发 finish 事件
const onFinish2 = ({ selectedOptions }) => {
  show2.value = false
  fieldValue2.value = selectedOptions.map((option) => option.text).join('/')
}

const show3 = ref(false)
const fieldValue3 = ref('')
const cascaderValue3 = ref('')
const options3 = ref([
  {
    text: '浙江省',
    value: '330000',
    children: []
  }
])
const onChange3 = ({ value }) => {
  if (value === options3.value[0].value && options3.value[0].children.length === 0) {
    // 模拟数据请求
    showLoadingToast('加载中...')
    setTimeout(() => {
      options3.value[0].children = [
        { text: '杭州市', value: '330100' },
        { text: '宁波市', value: '330200' }
      ]
      closeToast()
    }, 1000)
  }
}
const onFinish3 = ({ selectedOptions }) => {
  show3.value = false
  fieldValue3.value = selectedOptions.map((option) => option.text).join('/')
}

const show4 = ref(false)
const fieldValue4 = ref('')
const code = ref('')
const fieldNames = {
  text: 'name',
  value: 'code',
  children: 'items'
}
const options4 = [
  {
    name: '浙江省',
    code: '330000',
    items: [{ name: '杭州市', code: '330100' }]
  },
  {
    name: '江苏省',
    code: '320000',
    items: [{ name: '南京市', code: '320100' }]
  }
]

const onFinish4 = ({ selectedOptions }) => {
  show4.value = false
  fieldValue4.value = selectedOptions.map((option) => option.name).join('/')
}

const show5 = ref(false)
const fieldValue5 = ref('')
const code1 = ref('')
const options5 = [
  {
    text: '浙江省',
    value: '330000',
    children: [{ text: '杭州市', value: '330100' }]
  },
  {
    text: '江苏省',
    value: '320000',
    children: [{ text: '南京市', value: '320100' }]
  }
]
const onFinish5 = ({ selectedOptions }) => {
  show5.value = false
  fieldValue5.value = selectedOptions.map((option) => option.text).join('/')
}
</script>
<style lang="scss" scoped>
:deep(.van-cascader__title) {
  margin: 0;
  font-size: 16px;
}
.current-level {
  font-size: 14px;
  padding: 16px 16px 0;
  color: var(--van-gray-6);
}
</style>
