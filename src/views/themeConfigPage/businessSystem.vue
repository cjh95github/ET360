<script setup lang="ts">
import { generate } from '@ant-design/colors'
import {
  Button,
  Modal,
  message,
  Anchor,
  Form,
  Input,
  theme as antdTheme,
  Collapse,
  Layout,
  Space,
  Select,
  Flex,
  Slider,
  InputNumber,
  FusedThemeConfig,
  defaultToken,
  ConfigProvider,
  Tooltip
} from '@design-middle-center/fuse-design-vue'
import { Sketch } from '@ckpack/vue-color'
import { getAssetsFile } from '@/utils/util.js'
import api from '@/api/index.js'
import { getOdinTheme, setOdinTheme } from '@/api/themeConfig.js'
import colorPickerComponent from './colorPickerComponent.vue'
import CHERY_EXPAND from '@/assets/images/chery-expand.png'
import CHERY_UNEXPAND from '@/assets/images/chery-unexpand.png'
import CollpaseBtn from '@/assets/images/collapse-icon.png'
import CollpaseBtnHidden from '@/assets/images/collapse-icon-hidden.png'
import { colorRenderList, sizeList, styleList, appList } from './colorRenderList.js'
import exampleComponent from './exampleComponent.vue'
import { ref, onMounted, watch, reactive, computed } from 'vue'
const HOST_URL = import.meta.env.VITE_HOST_URL
const { useToken, defaultAlgorithm, defaultSeed } = antdTheme
const mapToken = defaultAlgorithm(defaultSeed)
const editCategory = ref([
  {
    key: 'part-1',
    href: '#part-1',
    title: '颜色'
  },
  {
    key: 'part-2',
    href: '#part-2',
    title: '尺寸'
  },
  {
    key: 'part-3',
    href: '#part-3',
    title: '风格'
  }
])
const activeLogoIndex = ref(0)
const logoList = ref([
  {
    label: 'ODIN',
    key: 'odin',
    icon: getAssetsFile('svg/ODIN.svg')
  },
  {
    label: 'DMS',
    key: 'dms',
    icon: getAssetsFile('svg/chery.svg')
  },
])

const toggleIcon = (index) => {
  if (index >= 1) return
  activeLogoIndex.value = index
}

const brandName = computed(() => logoList.value[activeLogoIndex.value].label)
// TODO 可能需要移下来
const EnvOption = [
  {
    label: '开发环境',
    value: 'dev'
  },
  {
    label: '测试环境',
    value: 'sit'
  },
  {
    label: 'uat环境',
    value: 'uat'
  },
  {
    label: '生产环境',
    value: 'prod'
  }
]
const envValue = ref('sit')
const editCount = ref(0)
const showCollpaseBtn = ref(false)
const leftBtnActive = ref(0)
const isHiddenSlide = ref(false)
const editFormToken = reactive({})
const modalVisible = ref(false)
const formState = reactive({
  username: '',
  password: ''
})
const editedMap = reactive(new Set())
const formToken = reactive({
  ...mapToken,
  ...defaultToken
  // ...this.props.theme.token,
})
const resetForm = {
  ...mapToken,
  ...defaultToken
}
console.log(formToken, 'formToken')
onMounted(() => {
  getThemeConfigFromDB()
  handleGetOdinThemeInfo()
})
const checkCategory = (index) => {
  if (index < 2) {
    message.info('敬请期待')
  }
}

const handleClose = (isPublish) => {
  console.log(isPublish, 'isPublish')
  // const { theme } = this.props;
  // isPublish && this.changeTheme();
  // this.props.closePage();
}

const handleReset = () => {
  for (let key in formToken) {
    formToken[key] = resetForm[key]
    editFormToken[key] = resetForm[key]
  }
  console.log('reset theme...')
  console.log(editForm)
}

const changeSlideVisible = () => {
  isHiddenSlide.value = !isHiddenSlide.value
}

const getContainer = () => {
  return document.getElementById('scroll-content')
}

const setColor = (key, originVal, isInit) => {
  console.log(key, 'key', originVal, 'originVal', isInit, 'isInit')
  const val = typeof originVal === 'string' ? originVal : originVal.hex8
  var colorPlatte = generate(val)
  formToken[key] = val
  editFormToken[key] = val
  if (['colorPrimary', 'colorSuccess', 'colorWarning', 'colorError', 'colorInfo'].includes(key)) {
    const index = colorRenderList.findIndex((item) => item.mainColor.key === key)
    const arr = colorRenderList[index].stepColor.children
    const indexMap = {
      5: 6,
      6: 4,
      7: 5,
      8: 6
    }
    arr.map(({ key }, index) => {
      const target = index < 5 ? colorPlatte[index] : colorPlatte[indexMap[index] || index]
      formToken[key] = target
      editFormToken[key] = target
    })
  }
  !isInit && editedMap.add(key)
}

const handlePublish = async () => {
  if (location.href.includes('mychery')) {
    message.info('仅接入方系统管理员可用，请联系管理员发布')
    return
  }
  modalVisible.value = true
}
const handleOk = async () => {
  try {
    const loginRes = await api.loginOdin({
      username: formState.username,
      password: formState.password
    })
    if (loginRes.status === 200) {
      modalVisible.value = false
      // 继续执行保存表单的逻辑
      const res = await setOdinTheme(
        {
          // appId: 1,
          frontConfigJson: JSON.stringify(formToken)
        },
        envValue.value
      )
      if (res) {
        message.success('发布成功')
      }
    } else {
      message.error('登录失败，请检查用户名和密码')
    }
  } catch (error) {
    console.log(err)
    message.error('登录接口调用失败')
  }
}

const handleCancel = () => {
  modalVisible.value = false
}
const getThemeConfigFromDB = async () => {
  try {
    const res = await api.getThemeConfig({
      appId: 1
    })
    if (res) {
      console.log(res, 'res')
    }
  } catch (err) {
    console.log(err, 'err')
  }
}

const handleGetOdinThemeInfo = async () => {
  try {
    const res = await getOdinTheme(envValue.value)
    const { frontConfigJson } = res.data
    const data = JSON.parse(frontConfigJson)
    console.log(data, '...............')
    for (let key in data) {
      formToken[key] = data[key]
    }
  } catch (error) {
    console.error(error)
  }
}

const setNewEnv = (val) => {
  envValue.value = val
  handleGetOdinThemeInfo()
  console.log(val, 'val')
}

const genSizeMapToken2 = (token2) => {
  const { sizeUnit, sizeStep } = token2
  const compactSizeStep = sizeStep - 2
  return {
    sizeXXL: sizeUnit * (compactSizeStep + 10),
    sizeXL: sizeUnit * (compactSizeStep + 6),
    sizeLG: sizeUnit * (compactSizeStep + 2),
    sizeMD: sizeUnit * (compactSizeStep + 2),
    sizeMS: sizeUnit * (compactSizeStep + 1),
    size: sizeUnit * compactSizeStep,
    sizeSM: sizeUnit * compactSizeStep,
    sizeXS: sizeUnit * (compactSizeStep - 1),
    sizeXXS: sizeUnit * (compactSizeStep - 1)
  }
}
const setSize = (key, val) => {
  formToken[key] = val
  if (key === 'sizeStep' || key === 'sizeUnit') {
    let newToken = genSizeMapToken2(formToken)
    for (let key in newToken) {
      formToken[key] = newToken[key]
    }
  }
  editFormToken[key] = val
  editedMap.add(key)
}
const clickCategory = (idx, index) => {
  if (idx + index === 0) {
    return
  } else {
    // message.info('敬请期待')
  }
}
</script>

<template>
  <div class="business-system">
    <div class="app-logos">
      <div
        class="app-logo"
        :class="{ active: activeLogoIndex === index, disabled: index >= 1 }"
        v-for="(item, index) in logoList"
        :key="index"
        @click="toggleIcon(index)"
      >
        <img :src="item.icon" class="logo-item" />
      </div>
    </div>
    <div class="system-content">
      <div class="top-bar-container">
        <div class="left-btn-container">
          <span class="logo-name">{{ brandName }}</span>
          <!-- <div class="btn-toggle">
          <div :class="['btn-child', { active: leftBtnActive === 0 }]">界面换肤</div>
          <div @click="checkCategory(0)" :class="['btn-child', { active: leftBtnActive === 1 }]">
            素材管理
          </div>
        </div> -->
        </div>
        <div>
          <Space>
            <Select
              style="width: 120px"
              @change="setNewEnv"
              v-model:value="envValue"
              :options="EnvOption"
            ></Select>
            <div class="span-divider"></div>
            <span class="edit-count-text">
              共<span class="edit-count">{{ editCount }}</span
              >处修改
            </span>
            <Tooltip placement="topLeft" title="恢复到 FuseDesign 默认配置">
              <Button @click="handleReset">重置默认配置</Button>
            </Tooltip>
            <Button @click="handleClose(0)">取消编辑</Button>
            <Button type="primary" @click="handlePublish"> 发布</Button>
          </Space>
        </div>
      </div>
      <div class="antd-global-token-editor">
        <div :class="['token-panel-pro', { 'token-panel-pro-hidden': isHiddenSlide }]">
          <div
            class="collapse-btn"
            :style="{
              top: 'calc(50% - 32px)',
              width: showCollpaseBtn || isHiddenSlide ? '24px' : '0px',
              left: isHiddenSlide ? '0' : '480px'
            }"
            @click="changeSlideVisible"
          >
            <img :src="isHiddenSlide ? CollpaseBtnHidden : CollpaseBtn" />
          </div>
          <div
            :class="['token-panel-pro-content', { 'content-hidden': isHiddenSlide }]"
            id="scroll-content"
          >
            <div class="top-anchor">
              <Anchor
                :targetOffset="250"
                @click="(e) => e.preventDefault()"
                :getContainer="getContainer"
                direction="horizontal"
                :items="editCategory"
              />
            </div>
            <div class="token-panel-pro-list" id="part-1">
              <div class="token-panel-pro-color-themes">颜色</div>
              <div
                v-for="(item, index) in colorRenderList"
                :key="index"
                class="token-panel-pro-token-item"
              >
                <div class="token-panel-pro-token-item-seed">
                  <div class="color-title">
                    {{ item.mainColor.title }}
                  </div>
                  <div v-if="item.mainColor.title === '中性色'">
                    <div
                      v-for="(i, idx) in item.stepColor.children"
                      :key="`clolr-seed-${idx}`"
                      class="token-panel-pro-token-list-seed-block mb-10"
                    >
                      <span>{{ i.key }}</span>
                      <colorPickerComponent
                        @change="(val) => setColor(i.key, val)"
                        :value="formToken[i.key]"
                      ></colorPickerComponent>
                    </div>
                  </div>
                  <div v-else class="token-panel-pro-token-list-seed-block">
                    <span>{{ item.mainColor.key }}</span>
                    <colorPickerComponent
                      @change="(val) => setColor(item.mainColor.key, val)"
                      :value="formToken[item.mainColor.key]"
                    ></colorPickerComponent>
                  </div>
                </div>
                <Collapse
                  v-if="item.mainColor.title !== '中性色'"
                  :bordered="false"
                  :defaultActiveKey="['品牌色']"
                >
                  <Collapse.Panel key="size-map-token" header="梯度变量Map Token">
                    <div>
                      <div
                        v-for="(item, index) in item.stepColor.children"
                        :key="`collapse-map-${index}`"
                        class="token-panel-pro-token-collapse-map"
                      >
                        <div class="color-text">
                          {{ item.title }} <span class="color-key">{{ item.key }}</span>
                        </div>
                        <colorPickerComponent
                          @change="(val) => setColor(item.key, val)"
                          :value="formToken[item.key]"
                        ></colorPickerComponent>
                      </div>
                    </div>
                  </Collapse.Panel>
                </Collapse>
              </div>
            </div>
            <div class="token-panel-pro-list" id="part-2">
              <div class="token-panel-pro-color-themes">尺寸</div>
              <div v-for="(item, index) in sizeList" :key="`seed${index}`">
                <div class="token-panel-pro-token-item-seed">
                  <div class="color-title">{{ item.title }}</div>
                  <div
                    v-for="(i, idx) in item.mainSize"
                    :key="`block${idx}`"
                    class="token-panel-pro-token-list-seed-block mb-10"
                  >
                    <span>
                      {{ i.title }}
                      {{ i.key }}
                    </span>
                    <div :style="{ display: 'flex', width: '200px' }">
                      <Slider
                        class="size-slider"
                        :min="1"
                        :max="50"
                        @change="(val) => setSize(i.key, val)"
                        :value="formToken[i.key]"
                      ></Slider>
                      <InputNumber
                        className="size-input-number"
                        :min="1"
                        :max="50"
                        @change="(val) => setSize(i.key, val)"
                        :value="formToken[i.key]"
                      ></InputNumber>
                    </div>
                  </div>
                </div>
                <Collapse :bordered="false" defaultActiveKey="['品牌色']">
                  <Collapse.Panel key="size-map-token" header="梯度变量Map Token">
                    <Collapse :size="snall" expandIconPosition="end">
                      <Collapse.Panel
                        v-for="(obj, i) in item.stepSize"
                        :key="`size-${obj.title}-${i}`"
                        :header="obj.title"
                      >
                        <div
                          v-for="(item, index) in obj.children"
                          class="token-panel-pro-token-collapse-map"
                          :key="`collapse-size-map-${index}`"
                        >
                          <div class="color-text">
                            {{ item.title }} <span class="color-key">{{ item.key }}</span>
                          </div>
                          <InputNumber
                            style="width: 60px"
                            :value="formToken[item.key]"
                            @change="
                              (val) => {
                                setSize(item.key, val)
                              }
                            "
                          ></InputNumber>
                        </div>
                      </Collapse.Panel>
                    </Collapse>
                  </Collapse.Panel>
                </Collapse>
              </div>
            </div>
            <div class="token-panel-pro-list" id="part-3">
              <div class="token-panel-pro-color-themes">风格</div>
              <div v-for="(item, index) in styleList" :key="`style-seed-${index}`">
                <div class="token-panel-pro-token-item-seed">
                  <div class="color-title">{{ item.title }}</div>
                  <div v-if="item.mainSize">
                    <div class="token-panel-pro-token-list-seed-block mb-10">
                      <span>{{ item.mainSize.key }}</span>
                      <div :style="{ display: 'flex', width: '200px' }">
                        <Slider
                          class="size-slider"
                          :min="1"
                          :max="50"
                          @change="(val) => setSize(item.mainSize.key, val)"
                          :value="formToken[item.mainSize.key]"
                        ></Slider>
                        <InputNumber
                          class="size-input-number"
                          :min="1"
                          :max="50"
                          @change="(val) => setSize(item.mainSize.key, val)"
                          :value="formToken[item.mainSize.key]"
                        ></InputNumber>
                      </div>
                    </div>
                  </div>
                </div>
                <Collapse :bordered="false">
                  <Collapse.Panel key="size-map-token" :header="item.stepSize.title">
                    <div
                      v-for="(item1, index) in item.stepSize.children"
                      class="token-panel-pro-token-collapse-map"
                      :key="`collapse-size-map-${index}`"
                    >
                      <div class="color-text">
                        {{ item1.title }} <span class="color-key">{{ item1.key }}</span>
                      </div>
                      <InputNumber
                        style="width: 60px"
                        :value="formToken[item1.key]"
                        @change="
                          (val) => {
                            setSize(item1.key, val)
                          }
                        "
                      ></InputNumber>
                    </div>
                  </Collapse.Panel>
                </Collapse>
              </div>
            </div>
          </div>
        </div>
        <div class="preview-container" :style="{ height: 'calc(100vh - 94px)' }">
          <ConfigProvider :theme="{ cssVar: { key: 'themeConfig' }, token: { ...formToken } }">
            <exampleComponent></exampleComponent>
          </ConfigProvider>
        </div>
        <div className="appList" v-if="false">
          <div v-for="(item, index) in appList" :key="index">
            <div class="app-category">
              <div class="app-category-title">{{ item.title }}</div>
              <div
                v-for="(i, idx) in item.list"
                class="app-item"
                :class="{ disabled: !(idx === 0 && index === 0) }"
                @click="clickCategory(idx, index)"
                :key="idx"
              >
                <img :src="i" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Modal
      :model="formState"
      title="请输入用户名和密码"
      :visible="modalVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <Form style="margin-top: 20px" :label-col="{ span: 4 }" :wrapper-col="{ span: 18 }">
        <Form.Item label="用户名">
          <Input v-model:value="formState.username" />
        </Form.Item>
        <Form.Item label="密码">
          <Input v-model:value="formState.password" />
        </Form.Item>
      </Form>
    </Modal>
  </div>
</template>

<style scoped lang="scss" src="./style.scss"></style>
