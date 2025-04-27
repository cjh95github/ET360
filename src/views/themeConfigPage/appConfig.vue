<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-03-24 09:08:57
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-27 18:38:50
 * @FilePath: /fused-design/src/views/themeConfigPage/appConfig.vue
 * @Description: 
-->
<template>
  <div class="app-config">
    <div class="app-header">
      <div class="btn-toggle">
        <div @click="toggleEnv('1')" :class="['btn-child', { active: marketEnv === '1' }]">
          国内APP
        </div>
        <div
          @click="toggleEnv('2')"
          :class="['btn-child', 'disabled', { active: marketEnv === '2' }]"
        >
          国际APP
        </div>
      </div>
    </div>
    <div class="app-content">
      <div class="app-logos">
        <div
          class="app-logo"
          :class="{ active: activeLogoIndex === index, disabled: index >= 2 }"
          v-for="(item, index) in appList"
          :key="index"
          @click="toggleIcon(index)"
        >
          <img :src="item.icon" class="logo-item" />
        </div>
      </div>
      <ConfigProvider
        :locale="zhCN"
        :theme="{
          cssVar: { key: 'appConfig' },
          token: {
            borderRadius: 4
          }
        }"
      >
        <div class="app-theme-list">
          <div class="theme-header">
            <div class="header-left">
              <div class="theme-title">{{ curApp.label }}汽车APP</div>
              <div class="theme-count">（共{{ dataSource.length }}款皮肤）</div>
            </div>
            <div class="env-select">
              <Select
                style="width: 120px"
                @change="setNewEnv"
                v-model:value="developmentEnv"
                :options="EnvOption"
              ></Select>
            </div>
          </div>
          <div class="theme-content">
            <div class="theme-operation">
              <Button @click="addTheme" type="primary">新增皮肤</Button>
              <Input v-model:value="keyWords" style="width: 240px" placeholder="请输入皮肤名称查询">
                <template #prefix> <SearchOutlined style="color: #ccc" /> </template>
              </Input>
            </div>
            <div class="theme-list" ref="tableContainer">
              <Table
                :columns="columns"
                :data-source="filteredData"
                :pagination="false"
                :loading="loading"
                :scroll="{ x: 'max-content', y: tableHeight }"
                :rowKey="(record) => record.id"
                class="theme-table"
              >
                <template #bodyCell="{ column, record }">
                  <template v-if="column.key === 'status'">
                    <div class="status-name" :class="{ 'in-use': record.status === '1' }">
                      {{ getStatusName(record.status) }}
                    </div>
                  </template>
                  <template v-if="column.key === 'themeType'">
                    {{ getTypeName(record.themeType) }}
                  </template>
                  <template v-if="column.key === 'timePeriod'">
                    {{ getTimePeriod(record) }}
                  </template>
                  <template v-if="column.key === 'createTime'">
                    {{ formatTime(record.createdAt) }}
                  </template>
                  <template v-if="column.key === 'actions'">
                    <Button type="link" v-if="record.status === '1'" @click="stopUse(record)">
                      停用
                    </Button>
                    <Button type="link" v-else @click="startUse(record)">启用</Button>
                    <Button type="link" @click="view(record)">查看</Button>
                    <Button type="link" @click="edit(record)">编辑</Button>
                    <Button type="link" @click="preview(record)">预览</Button>
                  </template>
                </template>
              </Table>
            </div>
          </div>
          <!-- <edit-theme :actionType="actionType" @goback="goback" v-if="showDetail"></edit-theme> -->
          <component
            :is="curComponent"
            :actionType="actionType"
            :themeId="themeId"
            :appId="curApp.key"
            :marketEnv="marketEnv"
            :developmentEnv="developmentEnv"
            @goback="goback"
          ></component>
        </div>
      </ConfigProvider>
    </div>
    <Modal
      :model="formState"
      title="请输入操作秘钥"
      cancelText="取消"
      okText="确认"
      :visible="tokenVisible"
      @ok="setToken"
      @cancel="tokenVisible = false"
    >
      <Input v-model:value="formState.token" />
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive, shallowRef, createVNode, h } from 'vue'
import { getAssetsFile } from '@/utils/util.js'
import { SearchOutlined } from '@ant-design/icons-vue'
import {
  message,
  Modal,
  Button,
  Input,
  Select,
  Table,
  ConfigProvider
} from '@design-middle-center/fuse-design-vue'
import CheryEditTheme from './chery/edit/editTheme.vue'
import CheryPreviewTheme from './chery/preview/previewTheme.vue'
import IcarEditTheme from './icar/edit/editTheme.vue'
import IcarPreviewTheme from './icar/preview/previewTheme.vue'
import infoIcon from '@/assets/svg/info.svg'
import 'dayjs/locale/zh-cn'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import ThemeApi from '@/api/theme'

// 国内1 国际2
const marketEnv = ref('1')
const activeLogoIndex = ref(0)
const developmentEnv = ref('sit')
const keyWords = ref('')
const loading = ref(false)
// const showDetail = ref(false)
// 1新增 2编辑 3查看
const actionType = ref('')
const actionComponentType = ref('')
const tableContainer = ref<HTMLElement | null>(null)
const themeId = ref(0)

const formState = reactive({ token: '' })
const tokenVisible = ref(false)
const themeState = {}

const setToken = async () => {
  if (!formState.token) return
  await changeThemeStatus(formState.token)
  tokenVisible.value = false
  // 请求成功之后将token写入sessionStorage中 后续操作不需要再次输入
  sessionStorage.setItem('token', formState.token)
}

const tableHeight = ref(600)

const adjustScrollHeight = () => {
  if (tableContainer.value) {
    const containerHeight = window.innerHeight // Get the window height
    const otherElementsHeight = 316 // Subtract the height of other fixed elements (headers, buttons, etc.)
    tableHeight.value = containerHeight - otherElementsHeight
  }
}

const appList = ref([
  {
    label: 'iCAR',
    key: 'icar',
    icon: getAssetsFile('svg/icar.svg')
  },
  {
    label: '奇瑞',
    key: 'chery',
    icon: getAssetsFile('svg/chery.svg')
  },
  {
    label: 'nextAI',
    key: 'nextai',
    icon: getAssetsFile('svg/nextai.svg')
  }
  // {
  //   label: '星图',
  //   key: 'exeed',
  //   icon: getAssetsFile('svg/exeed.svg')
  // },
  // {
  //   label: '捷途',
  //   key: 'jetour',
  //   icon: getAssetsFile('svg/jetour.svg')
  // }
])

const dynamicComponentMap = {
  cheryedit: CheryEditTheme,
  cherypreview: CheryPreviewTheme,
  icaredit: IcarEditTheme,
  icarpreview: IcarPreviewTheme
}

const statusMap = {
  1: '启用',
  2: '停用'
}

const typeMap = {
  1: '通用',
  2: '全局应用'
}

// TODO 测试数据 需要从后端获取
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

const columns = [
  {
    title: '皮肤名称',
    dataIndex: 'name',
    key: 'name',
    width: 350
  },
  {
    title: '皮肤类型',
    dataIndex: 'themeType',
    key: 'themeType',
    width: 150
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 150
  },
  {
    title: '生效时间',
    dataIndex: 'timePeriod',
    key: 'timePeriod'
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime',
    width: 240
  },
  {
    title: '操作',
    dataIndex: 'actions',
    key: 'actions',
    width: 240
  }
]

let dataSource = shallowRef([])

onMounted(() => {
  getThemeList().then(() => {
    adjustScrollHeight()
  })
  window.addEventListener('resize', adjustScrollHeight)
})

const toggleEnv = (envCode) => {
  // 暂时不支持切换
  if (envCode === '2') return
  marketEnv.value = envCode
}

const toggleIcon = (index) => {
  if (index >= 2) return
  activeLogoIndex.value = index
  goback()
  // TODO 根据品牌拉取最新的列表数据
  getThemeList()
}

const curApp = computed(() => appList.value[activeLogoIndex.value])
// 默认不显示动态组件
const curComponent = computed(() => {
  const key = `${curApp.value.key}${actionComponentType.value}`
  return dynamicComponentMap[key] || null
})

const setNewEnv = (val) => {
  developmentEnv.value = val
  //   TODO 调用接口重新获取列表数据
}

/**
 * 查询皮肤列表数据
 */
const getThemeList = async () => {
  loading.value = true
  const params = {
    marketEnv: marketEnv.value,
    developmentEnv: developmentEnv.value,
    appId: curApp.value.key
  }
  dataSource.value = await ThemeApi.getThemeList(params)
  loading.value = false
}

const addTheme = () => {
  actionType.value = '1'
  actionComponentType.value = 'edit'
}

const getStatusName = (status = '2') => {
  return statusMap[status]
}

const getTypeName = (status = '2') => {
  return typeMap[status]
}

const getTimePeriod = (record) => {
  if (record.timePeriodType === '2') {
    return '永久'
  }
  return `${record.timeStart} - ${record.timeEnd}`
}

const formatTime = (utcTimeStr) => {
  return new Date(utcTimeStr).toLocaleString().replace(/\//g, '-')
}

const view = (record) => {
  actionType.value = '3'
  actionComponentType.value = 'edit'
  themeId.value = record.id
}

const edit = (record) => {
  actionType.value = '2'
  actionComponentType.value = 'edit'
  themeId.value = record.id
}

const changeThemeStatus = (token?: string) => {
  ThemeApi.editTheme({ ...themeState, token: token || undefined }).then(() => {
    message.success('操作成功')
    getThemeList()
  })
}

const modalConfirm = (record, title, content, status) => {
  Modal.confirm({
    title,
    icon: () =>
      h('img', { src: infoIcon, style: 'width: 18px; height: 18px; margin-right: 10px;' }),
    content: createVNode('div', { style: 'color: rgba(0, 0, 0, 0.65);' }, content),
    cancelText: '取消',
    okText: '确认',
    onOk() {
      if (!sessionStorage.getItem('token')) {
        tokenVisible.value = true
        return
      }
      changeThemeStatus()
    },
    onCancel() {
      console.log('Cancel')
    },
    class: 'app-config-confirm'
  })
}

const stopUse = (record) => {
  Object.assign(themeState, { id: record.id, status: '2', appId: curApp.value.key })
  modalConfirm(record, '确认停用？', `停用后该皮肤将不在${curApp.value.label} app展示`, '2')
}

const startUse = (record) => {
  Object.assign(themeState, { id: record.id, status: '1', appId: curApp.value.key })
  modalConfirm(record, '确认启用？', `启用后该皮肤将在${curApp.value.label} app展示`, '1')
}

const preview = (record) => {
  console.log(record)
  actionType.value = ''
  actionComponentType.value = 'preview'
  themeId.value = record.id
}

const goback = (update = false) => {
  // 不显示动态组件
  actionType.value = ''
  actionComponentType.value = ''
  if (update) {
    getThemeList()
  }
}

// 监听文字过滤
const filteredData = computed(() => {
  if (!keyWords.value.trim()) return dataSource.value // 关键词为空时返回全部数据

  return dataSource.value.filter((item) => item.name.includes(keyWords.value))
})
</script>

<style lang="scss">
.app-config-confirm {
  .ant-modal-confirm-title {
    flex: auto !important;
  }
}
</style>

<style scoped lang="scss">
.app-config {
  position: relative;
  z-index: 10;
  background-color: #ffffff;
  width: 100%;
  height: 100%;
  font-family: MiSans;
  .app-header {
    padding: 8px 16px;
    border-bottom: 1px solid #f0f0f0;
    .btn-toggle {
      padding: 2px;
      display: inline-flex;
      background-color: rgb(240, 243, 244);
      border-radius: 2px;
      .btn-child {
        font-size: 14px;
        cursor: pointer;
        border-radius: 2px;
        padding: 8px 12px;
        &.disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        &.active {
          background-color: #ffffff;
        }
      }
    }
  }

  .app-content {
    display: flex;
    height: calc(100% - 54px);
    .app-logos {
      width: 88px;
      padding: 24px 20px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: 0px 5px 10px 0px rgba(0, 0, 0, 0.1);
      .app-logo {
        cursor: pointer;
        width: 48px;
        height: 48px;
        border-radius: 8px;
        box-sizing: border-box;
        border: none;
        text-align: center;
        padding: 2px;
        border: 1.5px solid #ffffff;
        &.disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        &.active {
          border-color: #176bf8;
        }
        .logo-item {
          width: 40px;
          height: 40px;
          line-height: 48px;
        }
      }
    }
    .app-theme-list {
      position: relative;
      flex: 1;
      padding: 12px 16px 32px 16px;
      background-color: #f5f5f5;
      .theme-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 12px;
        .header-left {
          display: flex;
          align-items: center;
          .theme-title {
            font-size: 16px;
            font-weight: 520;
            line-height: 24px;
            letter-spacing: normal;
            color: #081225;
          }
          .theme-count {
            font-size: 14px;
            font-weight: 330;
            line-height: 22px;
            letter-spacing: normal;
            color: #999999;
          }
        }
      }
      .theme-content {
        padding: 16px;
        height: calc(100% - 32px);
        border-radius: 8px;
        background: #ffffff;
        .theme-operation {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 16px;
        }
        .theme-list {
          .theme-table {
            width: 100%;
            table-layout: fixed;

            :deep(.ant-table) {
              width: 100%;
              table-layout: fixed;
            }
          }
          .ant-btn {
            padding: 4px 8px;
          }
          .status-name {
            position: relative;
            &::after {
              content: '';
              position: absolute;
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: rgba(0, 0, 0, 0.25);
              left: -12px;
              top: 7px;
            }
            &.in-use {
              &::after {
                background: #00b277;
              }
            }
          }
        }
      }
    }
  }
}
</style>
