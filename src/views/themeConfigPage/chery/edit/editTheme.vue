<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-03-25 10:54:24
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-08 20:16:00
 * @FilePath: /fused-design/src/views/themeConfigPage/editTheme.vue
 * @Description: 
-->
<template>
  <page-container>
    <div class="edit-theme">
      <div class="edit-header">
        <div class="left" @click="returnBack">
          <img :src="getAssetsFile('svg/arrow.svg')" />
          <span>{{ actionName }}皮肤</span>
        </div>
      </div>
      <div class="edit-form">
        <Form
          :model="formData"
          :colon="false"
          labelAlign="right"
          :disabled="actionType === '3'"
          :label-col="{ style: 'width: 200px' }"
        >
          <FormItem label="皮肤名称" v-bind="validateInfos.name">
            <Input
              v-model:value="formData.name"
              show-count
              :maxlength="8"
              placeholder="请输入皮肤名称"
              style="width: 372px"
            />
          </FormItem>
          <FormItem label="皮肤icon" v-bind="validateInfos.iconList">
            <div class="icon-form">
              <Upload
                v-model:file-list="formData.iconList"
                :headers="headers"
                list-type="picture-card"
                class="avatar-uploader"
                :action="apiUrl"
                :before-upload="(file) => beforeUpload(file, 1)"
                :maxCount="1"
                @change="(info) => handleChange(info, 'iconList')"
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
          <FormItem label="生效时间" v-bind="validateInfos.timePeriodType">
            <RadioGroup v-model:value="formData.timePeriodType" @change="changeTimePeriodType">
              <Radio value="1">
                <span style="margin-right: 12px">时间区间</span>
                <RangePicker
                  v-model:value="formData.timePeriod"
                  :disabled="actionType === '3' || formData.timePeriodType === '2'"
                  :placeholder="['开始时间', '结束时间']"
                  separator="至"
                  show-time
                  format="YYYY-MM-DD HH:mm:ss	"
                  valueFormat="YYYY-MM-DD HH:mm:ss"
                />
              </Radio>
              <Radio value="2">永久</Radio>
            </RadioGroup>
          </FormItem>
          <FormItem v-bind="validateInfos.themeType">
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
          <FormItem label="底部icon" v-bind="validateInfos.bottomIconList" required>
            <div class="icon-list">
              <div
                class="icon-type"
                :class="key"
                v-for="(type, key) in formData.bottomIconList"
                :key="key"
              >
                <div class="title">
                  <div class="name">{{ bottomIconMap[key].name }}</div>
                  <div class="text">{{ bottomIconMap[key].text }}</div>
                </div>
                <div class="list">
                  <div class="icon-item" v-for="(icon, index) in type" :key="icon.key">
                    <Upload
                      v-model:file-list="formData.bottomIconList[key][index].url"
                      name="avatar"
                      :headers="headers"
                      list-type="picture-card"
                      class="avatar-uploader"
                      :action="apiUrl"
                      :before-upload="(file) => beforeUpload(file, 1)"
                      :maxCount="1"
                      @change="(info) => handleChange(info, `bottomIconList-${key}-${index}-url`)"
                      @preview="handlePreview"
                    >
                      <div v-if="formData.bottomIconList[key][index].url.length < 1">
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
          <FormItem
            :label="image.name"
            v-for="image in bgImages"
            :key="image.key"
            v-bind="validateInfos[image.key]"
          >
            <div class="icon-form">
              <Upload
                v-model:file-list="formData[image.key]"
                :headers="headers"
                list-type="picture-card"
                class="avatar-uploader"
                :action="apiUrl"
                :before-upload="(file) => beforeUpload(file, 3)"
                :maxCount="1"
                @change="(info) => handleChange(info, image.key)"
                @preview="handlePreview"
              >
                <div v-if="formData[image.key].length < 1">
                  <plus-outlined style="color: #999999" />
                  <div class="upload-text">上传图片</div>
                </div>
              </Upload>
              <label class="form-item-label">{{ image.text }}</label>
            </div>
          </FormItem>
          <FormItem label="首页金刚位">
            <div class="list">
              <div class="icon-item" v-for="(icon, index) in formData.jinGangIconList" :key="index">
                <Upload
                  v-model:file-list="formData.jinGangIconList[index].url"
                  name="avatar"
                  :headers="headers"
                  list-type="picture-card"
                  class="avatar-uploader"
                  :action="apiUrl"
                  :before-upload="(file) => beforeUpload(file, 3)"
                  :maxCount="1"
                  @change="(info) => handleChange(info, `jinGangIconList-${index}-url`)"
                  @preview="handlePreview"
                >
                  <div v-if="formData.jinGangIconList[index].url.length < 1">
                    <plus-outlined style="color: #999999" />
                    <div class="upload-text">上传图片</div>
                  </div>
                </Upload>
              </div>
            </div>
            <div class="icon-item-label">图片尺寸：320*240px，大小不超过3M，支持图片、GIF</div>
          </FormItem>
          <FormItem label="首页第一个轮播图">
            <div class="icon-form">
              <Upload
                v-model:file-list="formData.indexFirstCarousel"
                :headers="headers"
                list-type="picture-card"
                class="avatar-uploader"
                :action="apiUrl"
                :before-upload="(file) => beforeUpload(file, 3)"
                :maxCount="1"
                @change="(info) => handleChange(info, 'indexFirstCarousel')"
                @preview="handlePreview"
              >
                <div v-if="formData.indexFirstCarousel.length < 1">
                  <plus-outlined style="color: #999999" />
                  <div class="upload-text">上传图片</div>
                </div>
              </Upload>
              <label class="form-item-label"
                >图片尺寸：1080*834px，大小不超过3M，支持图片、GIF</label
              >
            </div>
          </FormItem>
        </Form>
      </div>
      <div class="edit-footer">
        <Button @click="returnBack">取消</Button>
        <Button type="primary" @click="submit">保存</Button>
      </div>
      <Modal :open="previewVisible" title="图片预览" :footer="null" @cancel="handleCancel">
        <img alt="preview" style="width: 100%" :src="previewImage" />
      </Modal>
    </div>
  </page-container>
</template>

<script setup lang="ts">
import { getAssetsFile } from '@/utils/util.js'
import { ref, reactive, toRaw, onBeforeMount, computed } from 'vue'
import { PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons-vue'
import {
  Button,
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
import PageContainer from '../../common/pageContainer.vue'
import mockData from '../mockData'

const API_HOST = import.meta.env.VITE_API_URL
const apiUrl = `${API_HOST}/api/aliUpload`

const useForm = Form.useForm

const props = defineProps<{
  actionType: string
}>()

const staticImageTypes = ['image/jpeg', 'image/png']
const dynamicImageTypes = ['image/gif', 'image/jpeg', 'image/png']

const previewVisible = ref(false)
const previewImage = ref('')

const bottomIconMap = {
  default: {
    name: '默认icon',
    text: '图片尺寸：72*72px，大小不超过1M'
  },
  actived: {
    name: '选中icon',
    text: '图片尺寸：120*120px，大小不超过1M，支持图片、GIF'
  }
}

const actionNameMap = { 1: '新增', 2: '编辑', 3: '查看' }

const iconNameMap = {
  index: '首页',
  student: '同学',
  myCar: '爱车',
  buyCar: '购车',
  mall: '商城',
  my: '我的'
}

const bgImages = [
  {
    name: '首页顶部背景',
    key: 'indexTopBgImage',
    text: '图片尺寸：1125*650px，大小不超过3M，支持图片、GIF'
  },
  {
    name: '同学顶部背景',
    key: 'studentTopBgImage',
    text: '图片尺寸：1125*480px，大小不超过3M，支持图片、GIF'
  },
  {
    name: '商城顶部背景',
    key: 'mallTopBgImage',
    text: '图片尺寸：1125*384px，大小不超过3M，支持图片、GIF'
  },
  {
    name: '我的顶部背景',
    key: 'myTopBgImage',
    text: '图片尺寸：1125*1125px，大小不超过3M，支持图片、GIF'
  }
]

// 表单默认数据
const initFormData = JSON.stringify({
  name: '',
  iconList: [],
  timePeriodType: '1',
  timePeriod: [],
  themeType: '1',
  bottomIconList: {
    default: Object.entries(iconNameMap).map(([key, text]) => {
      return { key: `${key}-default`, text, url: [] }
    }),
    actived: Object.entries(iconNameMap).map(([key, text]) => {
      return { key: `${key}-actived`, text, url: [] }
    })
  },
  indexTopBgImage: [],
  studentTopBgImage: [],
  mallTopBgImage: [],
  myTopBgImage: [],
  jinGangIconList: [
    {
      url: []
    },
    {
      url: []
    },
    {
      url: []
    }
  ],
  indexFirstCarousel: []
})

const formData = reactive(JSON.parse(initFormData))

const validateBottomIconList = (value) => {
  // 校验默认icon
  const defaultLost = value.default.find((item) => {
    return !item.url[0]?.url
  })

  if (defaultLost) return Promise.reject(`请上传${defaultLost.text}的默认icon`)

  // 校验选中icon
  const activedLost = value.actived.find((item) => {
    return !item.url[0]?.url
  })

  if (activedLost) return Promise.reject(`请上传${activedLost.text}的选中icon`)
  return Promise.resolve()
}

const validateTimePeriod = (value) => {
  if (value === '1' && !toRaw(formData).timePeriod?.length) {
    return Promise.reject('请输入生效时间区间')
  }
  return Promise.resolve()
}

const formRules = reactive({
  name: [{ required: true, message: '请输入皮肤名称' }],
  iconList: [{ required: true, message: '请上传皮肤icon' }],
  timePeriodType: [
    { required: true, message: '请选择生效时间' },
    {
      validator: (_, value) => validateTimePeriod(value),
      trigger: 'blur'
    }
  ],
  themeType: [{ required: true, message: '请选择皮肤类型' }],
  bottomIconList: [
    {
      validator: (_, value) => validateBottomIconList(value),
      trigger: 'blur'
    }
  ],
  indexTopBgImage: [{ required: true, message: '请上传首页顶部背景' }],
  studentTopBgImage: [{ required: true, message: '请上传同学顶部背景' }],
  mallTopBgImage: [{ required: true, message: '请上传商城顶部背景' }],
  myTopBgImage: [{ required: true, message: '请上传我的顶部背景' }]
})

const { validate, validateInfos } = useForm(formData, formRules)

const actionName = computed(() => actionNameMap[props.actionType])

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
    if (key.includes('-')) {
      const [key1, type, index, key2] = key.split('-')
      formData[key1][type][index][key2] = info.fileList.map((item) => {
        return { url: item.response?.data?.url || item.url }
      })
    } else {
      formData[key] = info.fileList.map((item) => {
        return { url: item.response?.data?.url || item.url }
      })
    }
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
const returnBack = () => {
  // 数据初始化
  Object.assign(formData, JSON.parse(initFormData))
  emit('goback')
}

// 切换生效时间为永久时的处理逻辑
const changeTimePeriodType = () => {
  if (formData.timePeriodType === '2') {
    formData.timePeriod = []
  }
}

const submit = () => {
  validate()
    .then(() => {
      const rawData = {
        ...toRaw(formData),
        timePeriod: formData.timePeriod.map((item) => toRaw(item))
      }
      console.log('formData>>>', rawData)
    })
    .catch((err) => {
      console.log('error', err)
    })
}

onBeforeMount(() => {
  console.log('actionType>>>', props.actionType)
  if (props.actionType !== '1') {
    Object.assign(formData, mockData.themeData)
  }
})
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
    border-bottom: 1px solid #f0f0f0;
    .left {
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
  }
  .edit-footer {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 12px 24px;
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    border-top: 1px solid #f0f0f0;
    background-color: #ffffff;
  }
  .edit-form {
    padding: 16px;
    overflow: auto;
    max-height: calc(100% - 105px);
    ::v-deep(.ant-form-item .ant-form-item-label > label::after) {
      margin-inline-end: 16px;
    }
    ::v-deep(.ant-input-show-count-suffix) {
      font-size: 12px;
    }
    ::v-deep(.avatar-uploader) {
      .ant-upload.ant-upload-select {
        width: 80px;
        height: 80px;
        margin-right: 0;
        border-radius: 4px;
        background-color: #fff;
      }
      .ant-upload-list.ant-upload-list-picture-card {
        .ant-upload-list-item-container {
          width: 80px;
          height: 80px;
          margin-inline: 0;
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
      display: inline-block;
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
    .list {
      display: flex;
      gap: 20px;
    }
    .icon-item-label {
      font-size: 14px;
      font-weight: 330;
      letter-spacing: normal;
      color: rgba(0, 0, 0, 0.45);
    }
  }
}
</style>
