<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-07 19:52:37
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-08 10:42:26
 * @Description: 
-->
<template>
  <Modal
    title="操作日志"
    cancelText="取消"
    okText="确认"
    :visible="visible"
    @cancel="closeModal"
    :footer="null"
    :bodyStyle="{ 'margin-top': '20px' }"
  >
    <div class="log-list">
      <div class="log-item" v-for="(log, index) in logList" :key="index">
        <span class="username">{{ `${log.username || '未知'}（${log.workNumber}）` }}</span>
        <span class="time">{{ new Date(log.time).toLocaleString() }}</span>
        <span class="operationType">{{ operationTypeMap[log.operationType] }}</span>
        <span class="theme">了该皮肤</span>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref, defineExpose } from 'vue'
import ThemeApi from '@/api/theme'
import { Modal } from '@design-middle-center/fuse-design-vue'

interface LogItem {
  appId: string;
  operationType: string;
  themeId: number;
  time: string;
  username: string;
  workNumber: string;
}

const visible = ref(false)
const logList = ref<LogItem[]>([])

const operationTypeMap = {
  1: '新增',
  2: '编辑',
  3: '启用',
  4: '停用'
}

async function toggleVisible(themeId?) {
  visible.value = !visible.value
  if (visible.value) {
    logList.value = await ThemeApi.getLogs({ themeId })
  }
}

const closeModal = () => {
  toggleVisible()
}

defineExpose({ toggleVisible })
</script>

<style lang="scss" scoped>
.log-list {
  .log-item {
    color: #081225;
    display: flex;
    line-height: 22px;
    .username {
      min-width: 130px;
    }
    .time {
      min-width: 130px;
    }
  }
}
</style>
