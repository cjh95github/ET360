<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-03-24 09:08:57
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-03-24 19:33:51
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
      <div class="app-theme">
        <div class="theme-header">
          <div class="header-left">
            <div class="theme-title">{{ brandName }}汽车APP</div>
            <div class="theme-count">（共10款皮肤）</div>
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
          <div class="theme-list" ref="tableWrapper">
            <Table
              :columns="columns"
              :data-source="dataSource"
              :pagination="false"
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
                  <Button type="link" @click="edit(record)">编辑</Button>
                  <Button type="link" v-if="record.status === '1'" @click="stopUse(record)">
                    停用
                  </Button>
                  <Button type="link" v-else @click="startUse(record)">上架</Button>
                  <Button type="link" danger @click="remove(record)">删除</Button>
                </template>
              </template>
            </Table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, shallowRef } from 'vue'
import { getAssetsFile } from '@/utils/util.js'
import { SearchOutlined } from '@ant-design/icons-vue'
import { Space, Button, Input, Select, Table } from '@design-middle-center/fuse-design-vue'

// 国内1 国际2
const interEnv = ref('1')
const activeLogoIndex = ref(0)
const envValue = ref('sit')
const keyWords = ref('')

const tableWrapper = shallowRef()
const tableScrollY = ref(0)
const appList = ref([
  {
    label: '奇瑞',
    key: 'chery',
    icon: getAssetsFile('webp/chery.webp')
  },
  {
    label: 'icar',
    key: 'icar',
    icon: getAssetsFile('webp/icar.webp')
  },
  {
    label: '星图',
    key: 'exeed',
    icon: getAssetsFile('webp/exeed.webp')
  },
  {
    label: '捷途',
    key: 'jt',
    icon: getAssetsFile('webp/jt.webp')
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
    key: 'type'
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status'
  },
  {
    title: '生效时间',
    dataIndex: 'timePeriod',
    key: 'timePeriod'
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime'
  },
  {
    title: '操作',
    dataIndex: 'actions',
    key: 'actions'
  }
]

const dataSource = [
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
]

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
  console.log('addTheme>>>')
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

const edit = (record) => {
  console.log(record)
}

const stopUse = (record) => {
  console.log(record)
}

const startUse = (record) => {
  console.log(record)
}

const remove = (record) => {
  console.log(record)
}

// 计算可用高度
const calculateHeight = () => {
  if (!tableWrapper.value) return
  const wrapperHeight = tableWrapper.value.offsetHeight
  tableScrollY.value = wrapperHeight - 40 // 减去表头固定高度
}

onMounted(() => {
  console.log('qidong')
  calculateHeight()
  window.addEventListener('resize', calculateHeight)
})

// 监听文字过滤
watch(keyWords, () => {
  console.log(keyWords.value)
})
</script>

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
          border: 1.5px solid #000000;
        }
        .logo-item {
          width: 40px;
          height: 40px;
          line-height: 48px;
        }
      }
    }
    .app-theme {
      flex: 1;
      padding: 16px;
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
        height: calc(100% - 48px);
        background-color: #ffffff;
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
