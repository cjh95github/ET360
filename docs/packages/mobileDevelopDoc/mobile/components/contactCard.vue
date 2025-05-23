<template>
  <van-nav-bar title="contactCard" />

  <div class="h2">添加联系人</div>
  <van-contact-card type="add" @click="onAdd" />

  <div class="h2">编辑联系人</div>
  <van-contact-card type="edit" :tel="tel" :name="name" @click="onEdit" />

  <div class="h2">不可编辑</div>
  <van-contact-card type="edit" name="张三" tel="13000000000" :editable="false" />
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const onAdd = () => showToast('新增')

const tel = ref('13000000000')
const name = ref('张三')
const onEdit = () => showToast('edit')
</script>
