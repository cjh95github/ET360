<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-01 09:23:57
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-28 10:26:57
 * @Description: 
-->
<template>
  <a-form :model="uploadConfig">
    <a-form-item label="是否压缩" name="isCompress">
      <a-switch
        v-model:checked="uploadConfig.isCompress"
        checked-children="是"
        un-checked-children="否"
      />
    </a-form-item>
    <a-form-item name="isUnique">
      <template #label>
        <span color="orange" style="margin-right: 2px">文件上传模式</span>
        <a-tooltip placement="topLeft">
          <template #title>
            <span>
              增量上传会给文件名拼上时间戳，不会覆盖已有同名文件；覆盖上传会覆盖已有的同名文件
            </span>
          </template>
          <QuestionCircleOutlined style="color: #999999" />
        </a-tooltip>
      </template>
      <a-switch
        v-model:checked="uploadConfig.isUnique"
        checked-children="增量上传"
        un-checked-children="覆盖上传"
      />
    </a-form-item>
    <a-form-item label="oss服务">
      <a-radio-group v-model:value="uploadConfig.oss">
        <a-radio :value="config.key" v-for="config in ossConfigs" :key="config.key">
          {{ config.label }}
        </a-radio>
      </a-radio-group>
    </a-form-item>
    <a-form-item label="上传目录">
      <a-input
        style="width: 1000px"
        v-model:value="uploadConfig.filePath"
        placeholder="不填的话默认上传到design-middle-center/下，填的话会上传到design-middle-center/${your-direction}/下，目录不存在的话会自动创建"
      ></a-input>
    </a-form-item>
  </a-form>
  <a-upload
    v-model:file-list="fileList"
    name="file"
    :action="apiUrlPrefix + api"
    :headers="headers"
    :data="uploadConfig"
    @change="handleChange"
  >
    <a-button>
      <upload-outlined></upload-outlined>
      Click to Upload
    </a-button>
    <template #itemRender="{ file }">
      <a-space>
        <span :style="file.status === 'error' ? 'color: red' : ''">{{ file.name }}</span>
        <span style="color: #909090">{{ file.response?.data?.url }}</span>
      </a-space>
    </template>
  </a-upload>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import { UploadOutlined, QuestionCircleOutlined } from '@ant-design/icons-vue'
import type { UploadChangeParam } from 'ant-design-vue'
const API_HOST = import.meta.env.VITE_API_URL
const apiUrlPrefix = `${API_HOST}/api/`

const handleChange = (info: UploadChangeParam) => {
  if (info.file.status !== 'uploading') {
    console.log(info.file, info.fileList)
  }
  if (info.file.status === 'done') {
    message.success(`${info.file.name} file uploaded successfully`)
  } else if (info.file.status === 'error') {
    message.error(`${info.file.name} file upload failed.`)
  }
}

const ossConfigs = [
  {
    key: 'exeedDomesticOssConfig',
    label: '星途国内（华为云）',
    api: 'uploadImg'
  },
  {
    key: 'exeedGlobalUatOssConfig',
    label: '星途国际（华为云）',
    api: 'uploadImg'
  },
  {
    key: 'icarOssConfig',
    label: 'icar(华为云)',
    api: 'uploadImg'
  },
  {
    key: 'aliOssConfig',
    label: '奇瑞（阿里云）',
    api: 'aliUpload'
  }
]

const uploadConfig = reactive({
  isCompress: false,
  isUnique: false,
  filePath: '',
  oss: 'exeedDomesticOssConfig'
})

const api = computed(() => {
  const ossConfig = ossConfigs.find((config) => config.key === uploadConfig.oss)
  return ossConfig?.api || ''
})

const fileList = ref([])
const headers = {
  // 'content-type': 'multipart/form-data',
  authorization: 'authorization-text'
}
</script>
