<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-03-24 09:08:57
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-01 13:46:48
 * @FilePath: /fused-design/src/views/themeConfigPage/appConfig.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-config">
    <div class="app-header">
      <div class="btn-toggle">
        <div @click="toggleEnv('1')" :class="['btn-child', { active: interEnv === '1' }]">
          国内APP
        </div>
        <div @click="toggleEnv('2')" :class="['btn-child', { active: interEnv === '2' }]">
          国际APP
        </div>
      </div>
    </div>
    <div class="app-content">
      <div class="app-logos">
        <div
          class="app-logo"
          :class="{ active: activeLogoIndex === index }"
          v-for="(item, index) in appList"
          :key="index"
          @click="toggleIcon(index)"
        >
          <img :src="item.icon" class="logo-item" />
        </div>
      </div>
      <ConfigProvider :locale="zhCN" :theme="{ cssVar: { key: 'appConfig' } }">
        <div class="app-theme-list">
          <div class="theme-header">
            <div class="header-left">
              <div class="theme-title">{{ brandName }}汽车APP</div>
              <div class="theme-count">（共{{ dataSource.length }}款皮肤）</div>
            </div>
            <div class="env-select">
              <Select
                style="width: 120px"
                @change="setNewEnv"
                v-model:value="envValue"
                :options="EnvOption"
              ></Select>
            </div>
          </div>
          <div class="theme-content">
            <div class="theme-operation">
              <Button @click="addTheme" type="primary">新增皮肤</Button>
              <Input v-model:value="keyWords" style="width: 240px" placeholder="请输入皮肤名称查询">
                <template #prefix> <SearchOutlined /> </template>
              </Input>
            </div>
            <div class="theme-list" ref="modalContainer">
              <Table
                :columns="columns"
                :data-source="filteredData"
                :pagination="false"
                :scroll="{ y: 'calc(100vh - 300px)' }"
              >
                <template #bodyCell="{ column, record }">
                  <template v-if="column.key === 'status'">
                    <div class="status-name" :class="{ 'in-use': record.status === '1' }">
                      {{ getStatusName(record.status) }}
                    </div>
                  </template>
                  <template v-if="column.key === 'timePeriod'">
                    <div class="time-period">
                      {{ formatPeriod(record.timePeriod) }}
                    </div>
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
           <component :is="curComponent" :actionType="actionType" @goback="goback"></component>
        </div>
      </ConfigProvider>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, shallowRef, createVNode, h } from 'vue'
import { getAssetsFile } from '@/utils/util.js'
import { SearchOutlined } from '@ant-design/icons-vue'
import {
  Modal,
  Button,
  Input,
  Select,
  Table,
  ConfigProvider
} from '@design-middle-center/fuse-design-vue'
import EditTheme from './editTheme.vue'
import PreviewTheme from './PreviewTheme.vue'
import infoIcon from '@/assets/svg/info.svg'
import 'dayjs/locale/zh-cn'
import zhCN from 'ant-design-vue/es/locale/zh_CN'

// 国内1 国际2
const interEnv = ref('1')
const activeLogoIndex = ref(0)
const envValue = ref('sit')
const keyWords = ref('')
// const showDetail = ref(false)
// 1新增 2编辑 3查看
const actionType = ref('')
const modalContainer = ref<HTMLElement | null>(null)
// 默认不显示动态组件
const curComponent = ref(null)

const appList = ref([
  {
    label: '奇瑞',
    key: 'chery',
    icon: getAssetsFile('svg/chery.svg')
  },
  {
    label: 'icar',
    key: 'icar',
    icon: getAssetsFile('svg/icar.svg')
  },
  {
    label: '星图',
    key: 'exeed',
    icon: getAssetsFile('svg/exeed.svg')
  },
  {
    label: '捷途',
    key: 'jietu',
    icon: getAssetsFile('svg/jietu.svg')
  }
])

const statusMap = {
  1: '启用',
  2: '停用'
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
    key: 'name'
  },
  {
    title: '皮肤类型',
    dataIndex: 'type',
    key: 'type',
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
    key: 'timePeriod',
    width: 360
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime'
  },
  {
    title: '操作',
    dataIndex: 'actions',
    key: 'actions',
    align: 'center',
    width: 300
  }
]

const dataSource = shallowRef([
  {
    name: '皮肤1',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤2',
    type: '节日皮肤',
    status: '2',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤3',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤1',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤2',
    type: '节日皮肤',
    status: '2',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤3',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤1',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤2',
    type: '节日皮肤',
    status: '2',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤3',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤1',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤2',
    type: '节日皮肤',
    status: '2',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  },
  {
    name: '皮肤3',
    type: '节日皮肤',
    status: '1',
    timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
    createTime: '2022-01-04  00:00:00'
  }
])

const toggleEnv = (envCode) => {
  interEnv.value = envCode
}

const toggleIcon = (index) => {
  activeLogoIndex.value = index
}

const brandName = computed(() => appList.value[activeLogoIndex.value].label)

const setNewEnv = (val) => {
  envValue.value = val
  //   TODO 调用接口重新获取列表数据
}

const addTheme = () => {
  // showDetail.value = true
  curComponent.value = EditTheme
  actionType.value = '1'
}

const getStatusName = (status = '2') => {
  return statusMap[status]
}

const formatPeriod = (period) => {
  if (Array.isArray(period)) {
    return period.join(' - ')
  }

  return period
}

const view = (record) => {
  curComponent.value = EditTheme
  actionType.value = '3'
  console.log(record)
}

const edit = (record) => {
  curComponent.value = EditTheme
  actionType.value = '2'
  console.log(record)
}

const stopUse = (record) => {
  Modal.confirm({
    title: '确认停用？',
    icon: () =>
      h('img', { src: infoIcon, style: 'width: 18px; height: 18px; margin-right: 10px;' }),
    content: createVNode(
      'div',
      { style: 'color: rgba(0, 0, 0, 0.65);' },
      '停用后该皮肤将不在奇瑞app展示'
    ),
    cancelText: '取消',
    okText: '确认',
    onOk() {
      // TODO 调用接口后刷新列表数据
      console.log(record)
    },
    onCancel() {
      console.log('Cancel')
    },
    class: 'app-config-confirm'
  })
}

const startUse = (record) => {
  console.log(record)
  Modal.confirm({
    title: '确认启用？',
    icon: () =>
      h('img', { src: infoIcon, style: 'width: 18px; height: 18px; margin-right: 10px;' }),
    content: createVNode(
      'div',
      { style: 'color: rgba(0, 0, 0, 0.65);' },
      '启用后该皮肤将在奇瑞app展示'
    ),
    cancelText: '取消',
    okText: '确认',
    onOk() {
      // TODO 调用接口后刷新列表数据
      console.log(record)
    },
    onCancel() {
      console.log('Cancel')
    },
    class: 'app-config-confirm'
  })
}

const preview = (record) => {
  console.log(record)
  curComponent.value = PreviewTheme
}

const goback = () => {
  // showDetail.value = false
  curComponent.value = null
}

onMounted(() => {
  console.log('qidong')
})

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
  .app-header {
    padding: 8px 16px;
    border-top: 1px solid #f0f0f0;
    border-bottom: 1px solid #f0f0f0;
    .btn-toggle {
      padding: 2px;
      display: inline-flex;
      background-color: rgb(240, 243, 244);
      border-radius: 2px;
      .btn-child {
        cursor: pointer;
        border-radius: 2px;
        padding: 8px 12px;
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
        &.active {
          border: 1.5px solid #176BF8;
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
      padding: 16px 16px 32px 16px;
      background-color: #f5f5f5;
      .theme-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 16px;
        .header-left {
          display: flex;
          align-items: center;
          .theme-title {
            font-size: 16px;
            font-weight: 520;
            line-height: 24px;
            text-transform: uppercase;
            letter-spacing: normal;
            color: #081225;
          }
          .theme-count {
            font-size: 14px;
            font-weight: 330;
            line-height: 22px;
            text-transform: capitalize;
            letter-spacing: normal;
            color: #999999;
          }
        }
      }
      .theme-content {
        padding: 16px;
        height: calc(100% - 60px);
        border-radius: 8px;
        background: #ffffff;
        .theme-operation {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 16px;
        }
        .theme-list {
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
