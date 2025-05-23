<template>
  <van-nav-bar title="picker" />

  <div class="h2">基础用法</div>
  <van-picker
    title="标题"
    :columns="columns"
    @confirm="onConfirm"
    @cancel="onCancel"
    @change="onChange"
  />

  <div class="h2">搭配弹出层使用</div>
  <van-field
    v-model="fieldValue"
    is-link
    readonly
    label="城市"
    placeholder="选择城市"
    @click="showPicker = true"
  />
  <van-popup v-model:show="showPicker" destroy-on-close round position="bottom">
    <van-picker
      :model-value="pickerValue"
      :columns="columns"
      @cancel="showPicker = false"
      @confirm="onConfirm1"
    />
  </van-popup>

  <div class="h2">双向绑定</div>
  <van-picker v-model="selectedValues" title="标题" :columns="columns" />

  <div class="h2">多列选择</div>
  <van-picker title="标题" :columns="columns1" />

  <div class="h2">级联选择</div>
  <van-picker title="标题" :columns="columns2" />

  <div class="h2">禁用选项</div>
  <van-picker :columns="columns3" />

  <div class="h2">加载状态</div>
  <van-picker :columns="columns4" :loading="loading" />

  <div class="h2">空状态</div>
  <van-picker title="标题">
    <template #empty>
      <van-empty
        image="https://fastly.jsdelivr.net/npm/@vant/assets/custom-empty-image.png"
        image-size="80"
        description="No data"
      />
    </template>
  </van-picker>

  <div class="h2">自定义 Columns 的结构</div>
  <van-picker title="标题" :columns="columns5" :columns-field-names="customFieldName" />
</template>
<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'
const columns = [
  { text: '杭州', value: 'Hangzhou' },
  { text: '宁波', value: 'Ningbo' },
  { text: '温州', value: 'Wenzhou' },
  { text: '绍兴', value: 'Shaoxing' },
  { text: '湖州', value: 'Huzhou' }
]
const onConfirm = ({ selectedValues }) => {
  showToast(`当前值: ${selectedValues.join(',')}`)
}
const onChange = ({ selectedValues }) => {
  showToast(`当前值: ${selectedValues.join(',')}`)
}
const onCancel = () => showToast('取消')

const fieldValue = ref('')
const showPicker = ref(false)
const pickerValue = ref([])

const onConfirm1 = ({ selectedValues, selectedOptions }) => {
  showPicker.value = false
  pickerValue.value = selectedValues
  fieldValue.value = selectedOptions[0].text
}

const selectedValues = ref(['Wenzhou'])

const columns1 = [
  // 第一列
  [
    { text: '周一', value: 'Monday' },
    { text: '周二', value: 'Tuesday' },
    { text: '周三', value: 'Wednesday' },
    { text: '周四', value: 'Thursday' },
    { text: '周五', value: 'Friday' }
  ],
  // 第二列
  [
    { text: '上午', value: 'Morning' },
    { text: '下午', value: 'Afternoon' },
    { text: '晚上', value: 'Evening' }
  ]
]

const columns2 = [
  {
    text: '浙江',
    value: 'Zhejiang',
    children: [
      {
        text: '杭州',
        value: 'Hangzhou',
        children: [
          { text: '西湖区', value: 'Xihu' },
          { text: '余杭区', value: 'Yuhang' }
        ]
      },
      {
        text: '温州',
        value: 'Wenzhou',
        children: [
          { text: '鹿城区', value: 'Lucheng' },
          { text: '瓯海区', value: 'Ouhai' }
        ]
      }
    ]
  },
  {
    text: '福建',
    value: 'Fujian',
    children: [
      {
        text: '福州',
        value: 'Fuzhou',
        children: [
          { text: '鼓楼区', value: 'Gulou' },
          { text: '台江区', value: 'Taijiang' }
        ]
      },
      {
        text: '厦门',
        value: 'Xiamen',
        children: [
          { text: '思明区', value: 'Siming' },
          { text: '海沧区', value: 'Haicang' }
        ]
      }
    ]
  }
]

const columns3 = [
  { text: '杭州', value: 'Hangzhou', disabled: true },
  { text: '宁波', value: 'Ningbo' },
  { text: '温州', value: 'Wenzhou' }
]

const columns4 = []
const loading = ref(true)

const columns5 = [
  {
    cityName: '浙江',
    cities: [
      {
        cityName: '杭州',
        cities: [{ cityName: '西湖区' }, { cityName: '余杭区' }]
      },
      {
        cityName: '温州',
        cities: [{ cityName: '鹿城区' }, { cityName: '瓯海区' }]
      }
    ]
  },
  {
    cityName: '福建',
    cities: [
      {
        cityName: '福州',
        cities: [{ cityName: '鼓楼区' }, { cityName: '台江区' }]
      },
      {
        cityName: '厦门',
        cities: [{ cityName: '思明区' }, { cityName: '海沧区' }]
      }
    ]
  }
]

const customFieldName = {
  text: 'cityName',
  value: 'cityName',
  children: 'cities'
}
</script>
