<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-03-25 10:54:24
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-03-28 19:57:41
 * @FilePath: /fused-design/src/views/themeConfigPage/editTheme.vue
 * @Description: 
-->
<template>
  <div class="edit-theme">
    <div class="edit-header">
      <img :src="getAssetsFile('svg/arrow.svg')" @click="returnBack" />
      <span>{{ actionName }}皮肤</span>
    </div>
    <div class="edit-form">
      <Form :model="formData">
        <FormItem label="皮肤名称">
          <Input
            v-model:value="formData.name"
            show-count
            :maxlength="8"
            placeholder="请输入皮肤名称"
            style="width: 372px"
          />
        </FormItem>
        <FormItem label="皮肤icon">
          <div class="icon-form">
            <Upload
              v-model:file-list="formData.iconList"
              :headers="headers"
              list-type="picture-card"
              class="avatar-uploader"
              :action="apiUrl"
              :before-upload="beforeUpload"
              :maxCount="1"
              @change="(info) => handleChange(info, formData.iconList)"
              @preview="handlePreview"
            >
              <div v-if="formData.iconList.length < 1">
                <plus-outlined style="color: #999999" />
                <div class="upload-text">上传图片</div>
              </div>
            </Upload>
            <label class="form-item-label">图片尺寸：60*60px，大小不超过1M</label>
          </div>
        </FormItem>
        <FormItem label="生效时间">
          <RadioGroup v-model:value="formData.timePeriodType">
            <Radio value="1">
              <span style="margin-right: 12px">时间区间</span>
              <RangePicker
                v-model:value="formData.timePeriod"
                :disabled="formData.timePeriodType === '2'"
                :placeholder="['开始时间', '结束时间']"
                separator="至"
              />
            </Radio>
            <Radio value="2">永久</Radio>
          </RadioGroup>
        </FormItem>
        <FormItem>
          <template #label>
            <span color="orange" style="margin-right: 2px">皮肤类型</span>
            <Tooltip placement="topLeft">
              <template #title>
                <span>
                  温馨提示：通用类型，生效后会在用户的皮肤列表中露出，需要用户自主切换该皮肤；全局应用类型，在生效期内，用户打开APP时，直接展示该皮肤
                </span>
              </template>
              <QuestionCircleOutlined style="color: #999999" />
            </Tooltip>
          </template>
          <RadioGroup v-model:value="formData.themeType">
            <Radio value="1">通用</Radio>
            <Radio value="2">全局应用</Radio>
          </RadioGroup>
        </FormItem>
        <FormItem label="底部icon">
          <div class="icon-list">
            <div class="icon-type" :class="type.key" v-for="type in bottomIconType" :key="type.key">
              <div class="title">
                <div class="name">{{ type.name }}</div>
                <div class="text">{{ type.text }}</div>
              </div>
              <div class="list">
                <div class="icon-item" v-for="(icon, index) in type.list" :key="icon.key">
                  <Upload
                    v-model:file-list="formData.bottomIconList[type.key][index]"
                    name="avatar"
                    :headers="headers"
                    list-type="picture-card"
                    class="avatar-uploader"
                    :action="apiUrl"
                    :before-upload="(file) => beforeUpload(file, 1)"
                    :maxCount="1"
                    @change="(info) => handleChange(info, formData.bottomIconList[type.key])"
                    @preview="handlePreview"
                  >
                    <div v-if="formData.iconList.length < 1">
                      <plus-outlined style="color: #999999" />
                      <div class="upload-text">上传图片</div>
                    </div>
                  </Upload>
                  <div class="icon-item-label">{{ icon.text }}</div>
                </div>
              </div>
            </div>
          </div>
        </FormItem>
      </Form>
    </div>
    <Modal :open="previewVisible" title="图片预览" :footer="null" @cancel="handleCancel">
      <img alt="preview" style="width: 100%" :src="previewImage" />
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { getAssetsFile } from '@/utils/util.js'
import { ref, reactive } from 'vue'
import { PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons-vue'
import {
  Form,
  FormItem,
  Input,
  Upload,
  Modal,
  RadioGroup,
  Radio,
  RangePicker,
  Tooltip,
  message
} from '@design-middle-center/fuse-design-vue'
import type { UploadProps, UploadChangeParam } from '@design-middle-center/fuse-design-vue'
const API_HOST = import.meta.env.VITE_API_URL
const apiUrl = ref(`${API_HOST}/api/uploadImg`)

const props = defineProps<{
  actionName: string
}>()

const staticImageTypes = ['image/jpeg', 'image/png']
const dynamicImageTypes = ['image/gif', 'image/jpeg', 'image/png']

const previewVisible = ref(false)
const previewImage = ref('')

const bottomIconType = [
  {
    key: 'default',
    name: '默认icon',
    text: '图片尺寸：72*72px，大小不超过1M',
    list: [
      {
        key: 'index-default',
        text: '首页'
      },
      {
        key: 'student-default',
        text: '同学'
      },
      {
        key: 'myCar-default',
        text: '爱车'
      },
      {
        key: 'buyCar-default',
        text: '购车'
      },
      {
        key: 'mall-default',
        text: '商城'
      },
      {
        key: 'mine-default',
        text: '我的'
      }
    ]
  },
  {
    key: 'actived',
    name: '选中icon',
    text: '图片尺寸：120*120px，大小不超过1M，支持图片、GIF',
    list: [
      {
        key: 'index-actived',
        text: '首页'
      },
      {
        key: 'student-actived',
        text: '同学'
      },
      {
        key: 'myCar-actived',
        text: '爱车'
      },
      {
        key: 'buyCar-actived',
        text: '购车'
      },
      {
        key: 'mall-actived',
        text: '商城'
      },
      {
        key: 'mine-actived',
        text: '我的'
      }
    ]
  }
]

const formData = reactive({
  name: '',
  iconList: [],
  timePeriodType: '1',
  timePeriod: [],
  themeType: '1',
  bottomIconList: {
    default: [],
    actived: []
  }
})

const headers = {
  authorization: 'authorization-text'
}

const beforeUpload = (file: UploadProps['fileList'][number], fileSize: number = 1) => {
  //   const isJpgOrPng = ['image/png', 'image/jpeg'].includes(file.type)
  //   if (!isJpgOrPng) {
  //     message.error('仅支持上传jpg和png格式图片!')
  //   }
  const isLt2M = file.size / 1024 / 1024 < fileSize
  if (!isLt2M) {
    message.error('文件大小需要不能超过1MB!')
  }
  //   return isJpgOrPng && isLt2M
  return isLt2M
}

const handleChange = (info: UploadChangeParam, key) => {
  if (info.file.status === 'uploading') {
    return
  }
  if (info.file.status === 'done') {
    formData[key] = info.fileList.map((item) => ({
      ...item,
      url: item.response?.data?.url || item.url
    }))
  }
  if (info.file.status === 'error') {
    message.error('当前服务异常，请稍后再试！')
  }
}

function getBase64(file: File) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = (error) => reject(error)
  })
}

const handleCancel = () => {
  previewVisible.value = false
}

const handlePreview = async (file: UploadProps['fileList'][number]) => {
  if (!file.url && !file.preview) {
    file.preview = (await getBase64(file.originFileObj)) as string
  }
  previewImage.value = file.url || file.preview
  previewVisible.value = true
}

const emit = defineEmits(['goback'])
const returnBack = () => emit('goback')
</script>

<style scoped lang="scss">
.edit-theme {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  bottom: 16px;
  border-radius: 8px;
  background: #ffffff;
  .edit-header {
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }
  .edit-form {
    padding: 16px;
    ::v-deep(.avatar-uploader) {
      .ant-upload.ant-upload-select {
        width: 80px;
        height: 80px;
        margin-right: 0;
      }
      .ant-upload-list.ant-upload-list-picture-card {
        .ant-upload-list-item-container {
          width: 80px;
          height: 80px;
        }
      }
    }

    .upload-text {
      font-size: 12px;
      font-weight: 330;
      color: #999999;
    }
    .form-item-label {
      font-size: 14px;
      color: rgba(0, 0, 0, 0.45);
    }
    .icon-list {
      border-radius: 4px;
      background: #f9f9f9;
      padding: 16px 24px;
      .icon-type {
        &:nth-child(2) {
          margin-top: 24px;
        }
        .title {
          display: flex;
          gap: 8px;
          .name {
            font-size: 14px;
            font-weight: 380;
            color: #081225;
          }
          .text {
            font-size: 14px;
            font-weight: 330;
            color: rgba(0, 0, 0, 0.45);
          }
        }
        .list {
          margin-top: 16px;
          display: flex;
          gap: 24px;
          .icon-item-label {
            font-size: 14px;
            font-weight: 330;
            text-align: center;
            letter-spacing: normal;
            color: #666666;
          }
        }
      }
    }
  }
}
</style>
