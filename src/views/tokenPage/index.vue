<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-08 14:03:47
 * @LastEditors: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @LastEditTime: 2025-05-22 14:11:49
 * @Description: 
-->
<template>
  <div class="token-page">
    <div class="header">
      <Form layout="inline" :model="formState" @submit="addToken">
        <Form-Item>
          <Input v-model:value="formState.username" placeholder="用户名">
            <template #prefix><UserOutlined style="color: rgba(0, 0, 0, 0.25)" /></template>
          </Input>
        </Form-Item>
        <Form-Item>
          <Input v-model:value="formState.workNumber" placeholder="工号">
            <template #prefix><LockOutlined style="color: rgba(0, 0, 0, 0.25)" /></template>
          </Input>
        </Form-Item>
        <Form-Item>
          <Select
            v-model:value="formState.appId"
            style="width: 180px"
            placeholder="请选择配置的应用"
          >
            <Select-Option :value="item.key" v-for="item in appIds" :key="item.key">
              {{ item.label }}
            </Select-Option>
          </Select>
        </Form-Item>
        <Form-Item>
          <Button type="primary" html-type="submit">创建token</Button>
        </Form-Item>
      </Form>
    </div>
    <div class="body">
      <Table :columns="columns" :data-source="tokenList" :pagination="false">
        <template #bodyCell="{ column, record }">
          <Tag v-if="column.dataIndex === 'status'" :color="statusColorMap[record.status]">
            {{ statusMap[record.status] }}
          </Tag>
          <template v-if="column.dataIndex === 'actions'">
            <Button type="link" v-if="record.status === '1'" @click="updateToken(record, '0')">
              停用
            </Button>
            <Button type="link" v-else @click="updateToken(record, '1')">启用</Button>
            <Button type="link" @click="removeToken(record)">删除</Button>
          </template>
        </template>
      </Table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, toRaw } from 'vue'
import TokenApi from '@/api/token'
import { appIds } from '@/appEnum'
import {
  Tag,
  Button,
  Table,
  Form,
  FormItem,
  Input,
  Select,
  SelectOption,
  message
} from '@design-middle-center/fuse-design-vue'

interface TokenItem {
  id: string
  username: string
  workNumber: string
  appId: string
  createdTime: string
}

interface FormState {
  username: string
  workNumber: string
  appId: string
}

const tokenList = ref<TokenItem[]>([])
const formState = reactive<FormState>({
  username: '',
  workNumber: '',
  appId: 'chery'
})

const statusMap = { 0: '已失效', 1: '生效中' }
const statusColorMap = { 0: 'warning', 1: 'success' }

const columns = [
  {
    title: '用户名',
    dataIndex: 'username'
  },
  {
    title: '工号',
    dataIndex: 'workNumber'
  },
  {
    title: '所属应用',
    dataIndex: 'appId'
  },
  {
    title: '秘钥',
    dataIndex: 'id'
  },
  {
    title: '状态',
    dataIndex: 'status'
  },
  {
    title: '创建时间',
    dataIndex: 'createdTime'
  },
  {
    title: '操作',
    dataIndex: 'actions',
    width: 200
  }
]

const addToken = async () => {
  const formData = toRaw(formState)
  await TokenApi.addToken(formData)
  getTokens()
}

const updateToken = async (record, status) => {
  const data = { id: record.id, status }
  await TokenApi.updateToken(data)
  message.success('更新成功')
  getTokens()
}

const removeToken = async (record) => {
  if (record.status === '1') {
    message.warning('处于生效状态下的token无法删除，请先停用该token')
    return
  }
  const data = { id: record.id }
  await TokenApi.removeToken(data)
  message.success('删除成功')
  getTokens()
}

const getTokens = () => {
  TokenApi.queryTokens().then((res) => {
    tokenList.value = res.map((token) => {
      const createdTime = new Date(token.createdAt).toLocaleString()
      return { ...token, createdTime }
    })
  })
}

getTokens()
</script>

<style lang="scss" scoped>
.token-page {
  height: calc(100vh - 60px);
  padding: 20px;
  .header {
    margin-bottom: 20px;
  }
}
</style>
