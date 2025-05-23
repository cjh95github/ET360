<template>
  <van-nav-bar title="actionSheet" />
  <div class="h2">基础用法</div>
  <van-cell-group>
    <van-cell title="基础用法" is-link @click="show = true" />
    <van-cell title="展示图标" is-link @click="show1 = true"/>
    <van-cell title="展示取消按钮" is-link @click="show2 = true" />
    <van-cell title="展示描述信息" is-link @click="show3 = true"/>
  </van-cell-group>
  <div class="h2">选项状态</div>
  <van-cell title="选项状态" is-link @click="show4 = true" />

  <div class="h2">自定义面板</div>
  <van-cell title="自定义面板" is-link @click="show5 = true" />

  <van-action-sheet v-model:show="show" :actions="actions" @select="onSelect" />
  <van-action-sheet v-model:show="show1" :actions="actions1" @select="onSelect" />
  <van-action-sheet
    v-model:show="show2"
    :actions="actions"
    cancel-text="取消"
    close-on-click-action
    @cancel="onCancel"
  />
  <van-action-sheet
    v-model:show="show3"
    :actions="actions2"
    cancel-text="取消"
    description="这是一段描述信息"
    close-on-click-action
  />

  <van-action-sheet
    v-model:show="show4"
    :actions="actions4"
    cancel-text="取消"
    close-on-click-action
  />

  <van-action-sheet v-model:show="show5" title="标题">
    <div class="content">内容</div>
  </van-action-sheet>
</template>
<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile';

const show = ref(false);
const actions = [
  { name: '选项一' },
  { name: '选项二' },
  { name: '选项三' },
];
const onSelect = (item) => {
  // 默认情况下点击选项时不会自动收起
  // 可以通过 close-on-click-action 属性开启自动收起
  show.value = false;
  showToast(item.name);
};

const show1 = ref(false);
const actions1 = [
  { name: '选项一', icon: 'cart-o' },
  { name: '选项二', icon: 'shop-o' },
  { name: '选项三', icon: 'star-o' },
];

const show2 = ref(false);
const onCancel = () => showToast('取消');

const show3 = ref(false);
const actions2 = [
  { name: '选项一' },
  { name: '选项二' },
  { name: '选项三', subname: '描述信息' },
];

const show4 = ref(false);
const actions4 = [
  { name: '着色选项', color: '#ee0a24' },
  { name: '禁用选项', disabled: true },
  { name: '加载选项', loading: true },
];

const show5 = ref(false);

</script>

<style scoped>
  .content {
    padding: 16px 16px 160px;
  }
</style>