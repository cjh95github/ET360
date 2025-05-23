<template>
  <van-nav-bar title="contactEdit" />

  <div class="h2">联系人编辑</div>
  <van-contact-edit
    is-edit
    show-set-default
    :contact-info="editingContact"
    set-default-label="设为默认联系人"
    @save="onSave"
    @delete="onDelete"
  />
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const editingContact = ref({
  tel: '',
  name: ''
})
const onSave = (contactInfo) => showToast('保存')
const onDelete = (contactInfo) => showToast('删除')
</script>
