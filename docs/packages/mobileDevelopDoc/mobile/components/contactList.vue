<template>
  <van-nav-bar title="contactList" />

  <div class="h2">基础用法</div>
  <van-contact-list
    v-model="chosenContactId"
    :list="list"
    default-tag-text="默认"
    @add="onAdd"
    @edit="onEdit"
    @select="onSelect"
  />
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const chosenContactId = ref('1')
const list = ref([
  {
    id: '1',
    name: '张三',
    tel: '13000000000',
    isDefault: true
  },
  {
    id: '2',
    name: '李四',
    tel: '1310000000'
  }
])

const onAdd = () => showToast('新增')
const onEdit = (contact) => showToast('编辑' + contact.id)
const onSelect = (contact) => showToast('选择' + contact.id)
</script>
