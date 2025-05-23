<template>
  <van-nav-bar title="checkbox" />
  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-checkbox v-model="checked">复选框</van-checkbox>
  </div>

  <div class="h2">禁用状态</div>
  <div class="wrapper">
    <van-checkbox v-model="checked1" disabled>复选框</van-checkbox>
    <van-checkbox v-model="checked2" disabled>复选框</van-checkbox>
  </div>

  <div class="h2">自定义形状</div>
  <div class="wrapper">
    <van-checkbox-group v-model="checked3" shape="square">
      <van-checkbox name="a">复选框 a</van-checkbox>
      <van-checkbox name="b">复选框 b</van-checkbox>
    </van-checkbox-group>
  </div>

  <div class="h2">自定义颜色</div>
  <div class="wrapper">
    <van-checkbox v-model="checked4" checked-color="#ee0a24">复选框</van-checkbox>
  </div>

  <div class="h2">自定义大小</div>
  <div class="wrapper">
    <van-checkbox v-model="checked5" icon-size="24px">复选框</van-checkbox>
  </div>

  <div class="h2">自定义图标</div>
  <div class="wrapper">
    <van-checkbox v-model="checked6">
      自定义图标
      <template #icon="props">
        <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
      </template>
    </van-checkbox>
  </div>

  <div class="h2">左侧文本</div>
  <div class="wrapper">
    <van-checkbox v-model="checked7" label-position="left">复选框</van-checkbox>
  </div>

  <div class="h2">禁用文本点击</div>
  <div class="wrapper">
    <van-checkbox v-model="checked8" label-disabled>复选框</van-checkbox>
  </div>

  <div class="h2">复选框组</div>
  <div class="wrapper">
    <van-checkbox-group v-model="checked9">
      <van-checkbox name="a">复选框 a</van-checkbox>
      <van-checkbox name="b">复选框 b</van-checkbox>
    </van-checkbox-group>
  </div>

  <div class="h2">水平排列</div>
  <div class="wrapper">
    <van-checkbox-group v-model="checked10" direction="horizontal">
      <van-checkbox name="a">复选框 a</van-checkbox>
      <van-checkbox name="b">复选框 b</van-checkbox>
    </van-checkbox-group>
  </div>

  <div class="h2">限制最大可选数</div>
  <div class="wrapper">
    <van-checkbox-group v-model="checked11" :max="2">
      <van-checkbox name="a">复选框 a</van-checkbox>
      <van-checkbox name="b">复选框 b</van-checkbox>
      <van-checkbox name="c">复选框 c</van-checkbox>
    </van-checkbox-group>
  </div>

  <div class="h2">全选与反选</div>
  <div class="wrapper">
    <van-checkbox-group v-model="checked12" ref="checkboxGroup">
      <van-checkbox name="a">复选框 a</van-checkbox>
      <van-checkbox name="b">复选框 b</van-checkbox>
      <van-checkbox name="c">复选框 c</van-checkbox>
    </van-checkbox-group>
    <van-space>
      <van-button type="primary" @click="checkAll">全选</van-button>
      <van-button type="primary" @click="toggleAll">反选</van-button>
    </van-space>
  </div>

  <div class="h2">搭配单元格使用</div>
  <div class="wrapper">
    <van-checkbox-group v-model="checked13">
      <van-cell-group inset>
        <van-cell
          v-for="(item, index) in list"
          clickable
          :key="item"
          :title="`复选框 ${item}`"
          @click="toggle(index)"
        >
          <template #right-icon>
            <van-checkbox :name="item" :ref="(el) => (checkboxRefs[index] = el)" @click.stop />
          </template>
        </van-cell>
      </van-cell-group>
    </van-checkbox-group>
  </div>

  <div class="h2">不确定状态</div>
  <div class="wrapper">
    <van-checkbox v-model="isCheckAll" :indeterminate="isIndeterminate" @change="checkAllChange">
      全选
    </van-checkbox>
    <hr>
    <van-checkbox-group v-model="checkedResult" @change="checkedResultChange">
      <van-checkbox v-for="item in list1" :key="item" :name="item"> 复选框 {{ item }} </van-checkbox>
    </van-checkbox-group>
  </div>
</template>
<script setup>
import { ref, onBeforeUpdate } from 'vue'
const checked = ref(true)

const checked1 = ref(false)
const checked2 = ref(true)

const checked3 = ref(['a', 'b'])

const checked4 = ref(true)

const checked5 = ref(true)

const checked6 = ref(true)
const activeIcon = 'https://fastly.jsdelivr.net/npm/@vant/assets/user-active.png'
const inactiveIcon = 'https://fastly.jsdelivr.net/npm/@vant/assets/user-inactive.png'

const checked7 = ref(true)

const checked8 = ref(true)

const checked9 = ref(['a', 'b'])

const checked10 = ref(['a', 'b'])

const checked11 = ref(['a', 'b'])

const checked12 = ref([])
const checkboxGroup = ref(null)
const checkAll = () => {
  checkboxGroup.value.toggleAll(true)
}
const toggleAll = () => {
  checkboxGroup.value.toggleAll()
}

const checked13 = ref([])
const list = ['a', 'b']
const checkboxRefs = ref([])
const toggle = (index) => {
  checkboxRefs.value[index].toggle()
}

onBeforeUpdate(() => {
  checkboxRefs.value = []
})

const list1 = ['a', 'b', 'c', 'd']

const isCheckAll = ref(false)
const checkedResult = ref(['a', 'b', 'd'])
const isIndeterminate = ref(true)

const checkAllChange = (val) => {
  checkedResult.value = val ? list1 : []
  isIndeterminate.value = false
}

const checkedResultChange = (value) => {
  const checkedCount = value.length
  isCheckAll.value = checkedCount === list1.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < list1.length
}
</script>
<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
:deep(.van-checkbox) {
  margin-bottom: 8px;
}

.img-icon {
  height: 20px;
}
</style>
