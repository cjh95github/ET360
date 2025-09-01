<template>
  <div class="chery-config-questionnaire">
    <div
      v-for="(field, key) in configForm"
      :key="key"
      class="field-wrapper"
    >
      <template v-if="field.type === '1'">
        <Textarea v-model:value="item.text" placeholder="问卷" auto-size v-for="(item,index) in field.data" :key="index" />
      </template>
      <template v-else-if="field.type === '2'">
        <div class="mt-20" v-for="(item,index) in field.data" :key="index">
          <Textarea v-model:value="item.text" placeholder="问答题" auto-size />
          <Textarea v-model:value="item.questionDesc" placeholder="待填写者填入" :auto-size="{ minRows: 3, maxRows: 3 }" class="mt-20" :disabled="true" />
        </div>
         <Button type="dashed" @click="addQuestion(field.type, key, field.id)" class="mt-20">新增题目</Button>
         <Button danger class="mt-20 ml-20" @click="removeQuestion(key)">删除题目</Button>
      </template>

      <template v-else-if="field.type === '3'">

        <div class="mt-20">
          <Textarea v-model:value="field.text" placeholder="输入问题" auto-size />
          <div class="mt-20 ml-20">
            <div v-for="(item, index) in field.data" :key="index" class="flex mt-20">
              <Radio :disabled="true"></Radio>
              <Textarea v-model:value="item.label" placeholder="请输入选项" auto-size>
              </Textarea>
              <span class="ml-20 delete-question-option" @click="deleteQuestionOption(field.id, index)">删除</span>
            </div>
            <div class="mt-20" @click="addQuestionOption(field.id)">添加选项</div>
            
          </div>
        </div>
        <Button type="dashed" @click="addQuestion(field.type, key, field.id)" class="mt-20">新增题目</Button>
        <Button danger class="mt-20 ml-20" @click="removeQuestion(key)">删除题目</Button>
      </template>
    </div>
     
    <Button type="primary" @click="saveQuestionnaire" class="mt-20">保存问卷</Button>
    <!-- <Checkbox.Group v-model:value="value3" :options="options" /> -->
  </div>
</template>
<script setup lang="ts">
import {
  Button,
  Drawer,
  Modal,
  Popover,
  Slider,
  Switch,
  message,
  Input,
  Textarea,
  InputNumber,
  Radio,
  Checkbox,
  FusedThemeConfig,
  Select
} from '@design-middle-center/fuse-design-vue'
import { Item } from 'ant-design-vue/es/menu';
import { ref, onBeforeMount } from 'vue'
interface IConfigForm { 
  type: string;
  id: string;
  title?: string;
  data?: Array<{ type: string, text: string, questionDesc?: string }> | Array<{ value: string, label: string }>;
}
const random8 = () => Math.random().toString(36).slice(-8);
const random12 = () => Math.random().toString(36).slice(-10);
const configForm = ref<IConfigForm[]>([
  { id: random8(), type: '1', title: "", data: [{ type: "text", text: "" }] },
  { id: random8(), type: '2', title: "", data: [{ type: "text", text: "", questionDesc: '' }] },
  { id: random8(), type: '3', title: "", data: [{ value: random12(), label: "" }, { value: random12(), label: "" }, { value: random12(), label: "" }]}
])
const options = [
  { label: 'Apple1', value: 'Apple' },
  { label: 'Pear1', value: 'Pear' },
  { label: 'Orange1', value: 'Orange' },
]
const value3 = ref(['Pear'])
// 添加问卷类型
const addQuestion = (type: string, index: number, id: string) => { 
  console.log(type, index, id, '新增===============');
  const idx = configForm.value.findIndex(item => item.id === id)
   console.log(idx, 'idx============');
   
  let newItem;
  if (type === '2') {
    newItem = {
      id: random8(),
      type: '2',
      title: '123',
      data: [{ type: "text", text: "123", questionDesc: '' }]
    }
  } else if (type === '3') { 
    newItem = { id: random8(), type: '3', title: "", data: [{ value: random12(), label: "" }, { value: random12(), label: "" }, { value: random12(), label: "" }]}
  }

  configForm.value.splice(idx + 1, 0, newItem);
   console.log(configForm.value, 'configForm==========');
}
// 删除问卷类型
const removeQuestion = (index: number) => { 
  configForm.value.splice(index, 1);
}

// 添加类型中选项

const addQuestionOption = (id: string) => { 
  const idx = configForm.value.findIndex(item => item.id === id);
  configForm.value[idx].data?.push({ value: random12(), label: "选项值" });
  console.log(configForm.value, 'addQuestionOption==========');
}

// 删除类型中的选项
const deleteQuestionOption = (id: string, index) => { 
  const idx = configForm.value.findIndex(item => item.id === id);
  configForm.value[idx].data?.splice(index, 1);
}

// 保存问卷
const saveQuestionnaire = () => { 
  const data = {
    origin: '1', // 1表示星途
    data: configForm.value
   }
  console.log(JSON.stringify(configForm.value), '保存到接口的数据==============');
}

</script>
<style scoped lang="scss">
  .chery-config-questionnaire { 
    padding: 20px;
    width: 100%;
    min-height: 100vh;
    .delete-question-option {
      display: inline-block;
      width: 60px;
      color: red;
      cursor: pointer;
    }
  }
  .cursor-pointer {
    cursor: pointer;
  }
  .mt-20 {
    margin-top: 20px;
  }
  .ml-20 {
    margin-left: 20px;
  }
  .flex {
    display: flex;
  }
</style>