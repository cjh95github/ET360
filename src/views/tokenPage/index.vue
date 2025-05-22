<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-08 14:03:47
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-15 16:40:59
 * @Description: 
-->
<template>
  <div class="token-page">
    <div class="header">
      <Form
        layout="inline"
        :model="formState"
        @submit="addToken"
      >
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
      <Table :columns="columns" :data-source="tokenList" :pagination="false"></Table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, toRaw } from 'vue'
import TokenApi from '@/api/token'
import { appIds } from '@/appEnum'
import {
  Button,
  Table,
  Form,
  FormItem,
  Input,
  Select,
  SelectOption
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
    title: '创建时间',
    dataIndex: 'createdTime'
  }
]

const addToken = async () => {
  const formData = toRaw(formState)
  await TokenApi.addToken(formData)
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
