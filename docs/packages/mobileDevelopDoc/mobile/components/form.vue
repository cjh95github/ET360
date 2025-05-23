<template>
  <van-nav-bar title="form" />

  <div class="h2">基础用法</div>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
        v-model="username"
        name="username"
        label="用户名"
        placeholder="用户名"
        :rules="[{ required: true, message: '请填写用户名' }]"
      />
      <van-field
        v-model="password"
        type="password"
        name="password"
        label="密码"
        placeholder="密码"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>
    <div style="margin: 16px">
      <van-button round block type="primary" native-type="submit"> 提交 </van-button>
    </div>
  </van-form>

  <div class="h2">校验规则</div>
  <van-form @failed="onFailed">
    <van-cell-group inset>
      <!-- 通过 pattern 进行正则校验 -->
      <van-field
        v-model="value1"
        name="pattern"
        placeholder="正则校验"
        :rules="[{ pattern, message: '请输入正确内容' }]"
      />
      <!-- 通过 validator 进行函数校验 -->
      <van-field
        v-model="value2"
        name="validator"
        placeholder="函数校验"
        :rules="[{ validator, message: '请输入正确内容' }]"
      />
      <!-- 通过 validator 返回错误提示 -->
      <van-field
        v-model="value3"
        name="validatorMessage"
        placeholder="校验函数返回错误提示"
        :rules="[{ validator: validatorMessage }]"
      />
      <!-- 通过 validator 进行异步函数校验 -->
      <van-field
        v-model="value4"
        name="asyncValidator"
        placeholder="异步函数校验"
        :rules="[{ validator: asyncValidator, message: '请输入正确内容' }]"
      />
    </van-cell-group>
    <div style="margin: 16px">
      <van-button round block type="primary" native-type="submit"> 提交 </van-button>
    </div>
  </van-form>

  <div class="h2">表单项类型</div>
  <van-form>
    <van-field name="switch" label="开关">
      <template #input>
        <van-switch v-model="checked" />
      </template>
    </van-field>
    <van-field name="checkbox" label="复选框">
      <template #input>
        <van-checkbox v-model="checked1" shape="square" />
      </template>
    </van-field>
    <van-field name="checkboxGroup" label="复选框组">
      <template #input>
        <van-checkbox-group v-model="groupChecked" direction="horizontal">
          <van-checkbox name="1" shape="square">复选框 1</van-checkbox>
          <van-checkbox name="2" shape="square">复选框 2</van-checkbox>
        </van-checkbox-group>
      </template>
    </van-field>
    <van-field name="radio" label="单选框">
      <template #input>
        <van-radio-group v-model="checked2" direction="horizontal">
          <van-radio name="1">单选框 1</van-radio>
          <van-radio name="2">单选框 2</van-radio>
        </van-radio-group>
      </template>
    </van-field>
    <van-field name="stepper" label="步进器">
      <template #input>
        <van-stepper v-model="value5" />
      </template>
    </van-field>
    <van-field name="rate" label="评分">
      <template #input>
        <van-rate v-model="value6" />
      </template>
    </van-field>
    <van-field name="slider" label="滑块">
      <template #input>
        <van-slider v-model="value7" />
      </template>
    </van-field>
    <van-field name="uploader" label="文件上传">
      <template #input>
        <van-uploader v-model="value8" />
      </template>
    </van-field>
    <van-field
      v-model="result"
      is-link
      readonly
      name="picker"
      label="选择器"
      placeholder="点击选择城市"
      @click="showPicker = true"
    />
    <van-popup v-model:show="showPicker" destroy-on-close position="bottom">
      <van-picker
        :columns="columns"
        :model-value="pickerValue"
        @confirm="onConfirm"
        @cancel="showPicker = false"
      />
    </van-popup>
    <van-field
      v-model="result1"
      is-link
      readonly
      name="datePicker"
      label="时间选择"
      placeholder="点击选择时间"
      @click="showPicker1 = true"
    />
    <van-popup v-model:show="showPicker1" destroy-on-close position="bottom">
      <van-date-picker
        :model-value="pickerValue1"
        @confirm="onConfirm1"
        @cancel="showPicker1 = false"
      />
    </van-popup>
    <van-field
      v-model="result2"
      is-link
      readonly
      name="area"
      label="地区选择"
      placeholder="点击选择省市区"
      @click="showArea2 = true"
    />
    <van-popup v-model:show="showArea2" destroy-on-close position="bottom">
      <van-area
        :area-list="areaList"
        :model-value="pickerValue2"
        @confirm="onConfirm2"
        @cancel="showArea2 = false"
      />
    </van-popup>
    <van-field
      v-model="result3"
      is-link
      readonly
      name="calendar"
      label="日历"
      placeholder="点击选择日期"
      @click="showCalendar3 = true"
    />
    <van-calendar v-model:show="showCalendar3" @confirm="onConfirm3" />
    <div class="wrapper">
      <van-button block type="primary" round>提交</van-button>
    </div>
  </van-form>
</template>
<script setup>
import { ref } from 'vue'
import { closeToast, showLoadingToast } from '@design-middle-center/fuse-design-mobile'
import { areaList } from '@design-middle-center/fuse-design-mobile/dataArea.js'

const username = ref('')
const password = ref('')
const onSubmit = (values) => {
  console.log('submit', values)
}

const value1 = ref('')
const value2 = ref('')
const value3 = ref('abc')
const value4 = ref('')
const pattern = /\d{6}/

// 校验函数返回 true 表示校验通过，false 表示不通过
const validator = (val) => /1\d{10}/.test(val)

// 校验函数可以直接返回一段错误提示
const validatorMessage = (val) => `${val} 不合法，请重新输入`

// 校验函数可以返回 Promise，实现异步校验
const asyncValidator = (val) =>
  new Promise((resolve) => {
    showLoadingToast('验证中...')

    setTimeout(() => {
      closeToast()
      resolve(val === '1234')
    }, 1000)
  })

const onFailed = (errorInfo) => {
  console.log('failed', errorInfo)
}

const checked = ref(false)

const checked1 = ref(false)
const groupChecked = ref([])

const checked2 = ref('1')

const value5 = ref(1)

const value6 = ref(3)

const value7 = ref(50)

const value8 = ref([{ url: 'https://fastly.jsdelivr.net/npm/@vant/assets/leaf.jpeg' }])

const result = ref('')
const pickerValue = ref([])
const showPicker = ref(false)
const columns = [
  { text: '杭州', value: 'Hangzhou' },
  { text: '宁波', value: 'Ningbo' },
  { text: '温州', value: 'Wenzhou' },
  { text: '绍兴', value: 'Shaoxing' },
  { text: '湖州', value: 'Huzhou' }
]

const onConfirm = ({ selectedValues, selectedOptions }) => {
  result.value = selectedOptions[0]?.text
  pickerValue.value = selectedValues
  showPicker.value = false
}

const result1 = ref('')
const pickerValue1 = ref([])
const showPicker1 = ref(false)

const onConfirm1 = ({ selectedValues }) => {
  result1.value = selectedValues.join('/')
  pickerValue1.value = selectedValues
  showPicker1.value = false
}

const result2 = ref('')
const pickerValue2 = ref('')
const showArea2 = ref(false)
const onConfirm2 = ({ selectedValues, selectedOptions }) => {
  pickerValue2.value = selectedValues.length ? selectedValues[selectedValues.length - 1] : ''
  showArea2.value = false
  result2.value = selectedOptions.map((item) => item.text).join('/')
}

const result3 = ref('')
const showCalendar3 = ref(false)
const onConfirm3 = (date) => {
  result3.value = `${date.getMonth() + 1}/${date.getDate()}`
  showCalendar3.value = false
}
</script>
<style lang="scss" scoped>
  .wrapper{
    padding: 0 16px;
  }
</style>