<script setup>
import {
  Card,
  Space,
  Menu,
  Radio,
  Table,
  Dropdown,
  Button,
  Checkbox,
  Tag,
  Divider,
  Select,
  DatePicker,
  Form,
  Input
} from '@design-middle-center/fuse-design-vue'
import { UserOutlined } from '@ant-design/icons-vue'

import { reactive, ref, watch, h, computed } from 'vue'
import {
  MailOutlined,
  AppstoreOutlined,
  SettingOutlined,
  SmileOutlined,
  DownOutlined
} from '@ant-design/icons-vue'

// form
const RadioValue = ref('1')
const activeKey = ref('1')
const CheckboxValue = ref('Apple')
const plainOptions = ['Apple', 'Pear', 'Orange']
const formState = reactive({
  username: '',
  password: ''
})
const value3 = ref(['a1', 'b2'])
const size = ref('middle')
const timePick = ref('')
const onFinish = (values) => {
  console.log('Success:', values)
}
const onFinishFailed = (errorInfo) => {
  console.log('Failed:', errorInfo)
}
const disabled = computed(() => {
  return !(formState.username && formState.password)
})

// menu
const selectedKeys = ref(['1'])
const openKeys = ref(['sub1'])
function getItem(label, key, icon, children, type) {
  return {
    key,
    icon,
    children,
    label,
    type
  }
}
const items = reactive([
  getItem('Navigation One', 'sub1', () => h(MailOutlined), [
    getItem('Item 1', 'g1', null, [getItem('Option 1', '1'), getItem('Option 2', '2')], 'group'),
    getItem('Item 2', 'g2', null, [getItem('Option 3', '3'), getItem('Option 4', '4')], 'group')
  ]),
  getItem('Navigation Two', 'sub2', () => h(AppstoreOutlined), [
    getItem('Option 5', '5'),
    getItem('Option 6', '6'),
    getItem('Submenu', 'sub3', null, [getItem('Option 7', '7'), getItem('Option 8', '8')])
  ]),
  {
    type: 'divider'
  },
  getItem('Navigation Three', 'sub4', () => h(SettingOutlined), [
    getItem('Option 9', '9'),
    getItem('Option 10', '10'),
    getItem('Option 11', '11'),
    getItem('Option 12', '12')
  ]),
  getItem('Group', 'grp', null, [getItem('Option 13', '13'), getItem('Option 14', '14')], 'group')
])
const handleClick = (e) => {
  console.log('click', e)
}
watch(openKeys, (val) => {
  console.log('openKeys', val)
})
// table

const columns = [
  {
    name: 'Name',
    dataIndex: 'name',
    key: 'name'
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age'
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address'
  },
  {
    title: 'Tags',
    key: 'tags',
    dataIndex: 'tags'
  },
  {
    title: 'Action',
    key: 'action'
  }
]
const description = 'This is a description'
const data = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer']
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['loser']
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    tags: ['cool', 'teacher']
  },
  {
    key: '4',
    name: 'Joe Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    tags: ['cool', 'teacher']
  },
  {
    key: '5',
    name: 'Joe Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    tags: ['cool', 'teacher']
  },
  {
    key: '6',
    name: 'Joe Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    tags: ['cool', 'teacher']
  },
  {
    key: '7',
    name: 'Joe Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    tags: ['cool', 'teacher']
  }
]
</script>

<template>
  <Card style="max-width: 960px; min-width: 760px; margin: auto">
    <Space direction="vertical" :size="20">
      <div style="display: flex; align-items: start">
        <div>
          <Menu
            id="dddddd"
            v-model:openKeys="openKeys"
            v-model:selectedKeys="selectedKeys"
            style="width: 256px"
            mode="inline"
            :items="items"
            @click="handleClick"
          ></Menu>
        </div>
        <div style="margin-left: 16px">
          <Space style="width: 100%" :size="20" direction="vertical">
            <Space>
              <Radio.Group v-model:value="RadioValue" name="radioGroup">
                <Radio value="1">A</Radio>
                <Radio value="2">B</Radio>
                <Radio value="3">C</Radio>
                <Radio value="4">D</Radio>
              </Radio.Group>
              <Checkbox.Group
                v-model:value="CheckboxValue"
                name="checkboxgroup"
                :options="plainOptions"
              />
            </Space>
            <Space>
              <Select
                v-model:value="value3"
                mode="tags"
                :size="size"
                placeholder="Please select"
                style="width: 200px"
              ></Select>
              <Radio.Group v-model:value="size">
                <a-radio-button value="large">Large</a-radio-button>
                <a-radio-button value="middle">Middle</a-radio-button>
                <a-radio-button value="small">Small</a-radio-button>
              </Radio.Group>
            </Space>
            <Space>
              <DatePicker v-model:value="timePick" />
              <Dropdown>
                <a class="ant-dropdown-link" @click.prevent>
                  Hover me
                  <DownOutlined />
                </a>
                <template #overlay>
                  <Menu>
                    <Menu.Item>
                      <a href="javascript:;">1st menu item</a>
                    </Menu.Item>
                    <Menu.Item>
                      <a href="javascript:;">2nd menu item</a>
                    </Menu.Item>
                  </Menu>
                </template>
              </Dropdown>
            </Space>

            <Form
              :model="formState"
              name="horizontal_login"
              layout="inline"
              autocomplete="off"
              @finish="onFinish"
              @finishFailed="onFinishFailed"
            >
              <Form.Item
                label="Username"
                name="username"
                :rules="[{ required: true, message: 'Please input your username!' }]"
              >
                <Input v-model:value="formState.username">
                  <template #prefix>
                    <UserOutlined class="site-form-item-icon" />
                  </template>
                </Input>
              </Form.Item>

              <Form.Item>
                <Space>
                  <Button type="primary">查询</Button>
                  <Button>Search</Button>
                </Space>
              </Form.Item>
            </Form>

            <a-tabs defaultActiveKey="1">
              <a-tab-pane key="1" tab="Tab 1">Content of Tab Pane 1</a-tab-pane>
              <a-tab-pane key="2" tab="Tab 2" force-render>Content of Tab Pane 2</a-tab-pane>
              <a-tab-pane key="3" tab="Tab 3">Content of Tab Pane 3</a-tab-pane>
            </a-tabs>

            <a-steps
              :current="1"
              :items="[
                {
                  title: 'Finished',
                  description
                },
                {
                  title: 'In Progress',
                  description
                },
                {
                  title: 'Waiting',
                  description
                }
              ]"
            ></a-steps>
            <a-collapse v-model:activeKey="activeKey">
              <a-collapse-panel key="1" header="This is panel header 1">
                <p>{{ description }}</p>
              </a-collapse-panel>
              <a-collapse-panel key="2" header="This is panel header 2">
                <p>{{ description }}</p>
              </a-collapse-panel>
              <a-collapse-panel key="3" header="This is panel header 3" collapsible="disabled">
                <p>{{ description }}</p>
              </a-collapse-panel>
            </a-collapse>
            <a-rate :value="4" />
          </Space>
        </div>
      </div>
      <Table :pagination="{ defaultPageSize: 3 }" :columns="columns" :data-source="data">
        <template #headerCell="{ column }">
          <template v-if="column.key === 'name'">
            <span>
              <smile-outlined />
              Name
            </span>
          </template>
        </template>

        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            <a>
              {{ record.name }}
            </a>
          </template>
          <template v-else-if="column.key === 'tags'">
            <span>
              <Tag
                v-for="tag in record.tags"
                :key="tag"
                :color="tag === 'loser' ? 'volcano' : tag.length > 5 ? 'geekblue' : 'green'"
              >
                {{ tag.toUpperCase() }}
              </Tag>
            </span>
          </template>
          <template v-else-if="column.key === 'action'">
            <span>
              <a>Invite 一 {{ record.name }}</a>
              <Divider type="vertical" />
              <a>Delete</a>
            </span>
          </template>
        </template>
      </Table>
    </Space>
  </Card>
</template>

<style scoped></style>
