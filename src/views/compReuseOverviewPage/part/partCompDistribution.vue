<!--项目使用组件分布-->
<template>
  <div class="part-header">
    <h1>项目使用组件分布</h1>
    <div>
      <span>选择项目：</span>
      <a-select v-model:value="selectValue" style="width: 120px; margin-top: 16px">
        <a-select-option
          v-for="(item, idx) in selectOptions"
          :value="item.value"
          :key="`#${idx}`"
          >{{ item.label }}</a-select-option
        >
      </a-select>
    </div>
  </div>
  <div class="part-content">
    <div class="left">
      <div ref="refLeftChat"></div>
    </div>
    <div class="right">
      <div ref="refRightChat"></div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref, reactive, onBeforeUnmount } from 'vue'
import { Chart } from '@antv/g2'
import api from '@/api/compReuse.ts'
const refLeftChat = ref(null)
const refRightChat = ref(null)
let refLeftChatInstance = reactive(null)
let refRightChatInstance = reactive(null)
const selectValue = ref('')
const selectOptions = ref([])
const initData = () => {
  api.getAllProjectsLibUsages()
  selectOptions.value = [
    {
      value: '"@wanxiang/wanxiang-website"',
      label: '"@wanxiang/wanxiang-website"'
    },
    {
      value: 'fused-design',
      label: 'fused-design'
    }
  ]
  selectValue.value = selectOptions.value[0].value
}
const chartInit = () => {
  refLeftChatInstance = new Chart({
    container: refLeftChat.value,
    autoFit: true
  })
  refRightChatInstance = new Chart({
    container: refRightChat.value,
    autoFit: true
  })
}
const destroyChart = () => {
  refLeftChatInstance.destroy()
  refRightChatInstance.destroy()
}
const setLeftChartData = () => {
  const detail =
     // '[{"name":"AnchorLayoutMark","count":20},{"name":"AutoCycleScroll","count":11},{"name":"ButtonCollapse","count":10},{"name":"DynamicForm","count":8},{"name":"StepActions","count":8},{"name":"DesensitizationText","count":7},{"name":"TableVirtual","count":7},{"name":"useAsyncOptions","count":6},{"name":"useInvokeDialog","count":6},{"name":"CodeEditor","count":6},{"name":"Image","count":6},{"name":"Upload","count":6},{"name":"useDictStore","count":5},{"name":"AnchorLayout","count":5},{"name":"ButtonFolder","count":5},{"name":"Chart","count":5},{"name":"DesensitizationInput","count":5},{"name":"RichTextEditor","count":5},{"name":"OdinSteps","count":5},{"name":"Table","count":5},{"name":"PageContainer","count":4},{"name":"PageContainerHeader","count":4},{"name":"PageContainerBody","count":4},{"name":"PageContainerFooter","count":4},{"name":"useAsyncOption","count":3},{"name":"useUniqueId","count":3},{"name":"Button","count":3},{"name":"Icon","count":3},{"name":"DialogPicker","count":3},{"name":"DialogView","count":3},{"name":"FileList","count":3},{"name":"ImgViewer","count":3},{"name":"MapSelection","count":3},{"name":"Steps","count":3},{"name":"TableEditor","count":3},{"name":"PhonePreview","count":2},{"name":"useDialog","count":2},{"name":"useListTransition","count":2},{"name":"useStorage","count":2},{"name":"DialogEdit","count":2},{"name":"PopConfirmButton","count":2},{"name":"TableMoveBtn","count":2},{"name":"defineDictRequest","count":1},{"name":"useValidate","count":1},{"name":"useValidateList","count":1},{"name":"BatchSearch","count":1},{"name":"Crud","count":1},{"name":"CrudCombine","count":1},{"name":"CrudOdin","count":1},{"name":"Descriptions","count":1},{"name":"ImgHandlerDefault","count":1},{"name":"ImagePreview","count":1},{"name":"ImageViewerList","count":1},{"name":"RadioInput","count":1},{"name":"createIcon","count":1}]'
    "[{\"name\":\"message\",\"count\":6},{\"name\":\"Button\",\"count\":4},{\"name\":\"FusedThemeConfig\",\"count\":3},{\"name\":\"Modal\",\"count\":3},{\"name\":\"Form\",\"count\":3},{\"name\":\"Input\",\"count\":3},{\"name\":\"Space\",\"count\":3},{\"name\":\"Select\",\"count\":3},{\"name\":\"theme\",\"count\":2},{\"name\":\"defaultToken\",\"count\":2},{\"name\":\"Anchor\",\"count\":2},{\"name\":\"Collapse\",\"count\":2},{\"name\":\"Layout\",\"count\":2},{\"name\":\"Flex\",\"count\":2},{\"name\":\"Slider\",\"count\":2},{\"name\":\"InputNumber\",\"count\":2},{\"name\":\"ConfigProvider\",\"count\":2},{\"name\":\"Tooltip\",\"count\":2},{\"name\":\"Switch\",\"count\":1},{\"name\":\"Card\",\"count\":1},{\"name\":\"Menu\",\"count\":1},{\"name\":\"Radio\",\"count\":1},{\"name\":\"Table\",\"count\":1},{\"name\":\"Dropdown\",\"count\":1},{\"name\":\"Checkbox\",\"count\":1},{\"name\":\"Tag\",\"count\":1},{\"name\":\"Divider\",\"count\":1},{\"name\":\"DatePicker\",\"count\":1}]"
  const data = JSON.parse(detail)
  refLeftChatInstance.coordinate({ type: 'theta', innerRadius: 0.6 })
  refLeftChatInstance
    .interval()
    .transform({ type: 'stackY' })
    .data(data)
    .encode('y', 'count')
    .encode('color', 'name')
    .style('stroke', 'white')
    .style('inset', 1)
    .style('radius', 10)
    .scale('color', {
      palette: 'spectral',
      offset: (t) => t * 0.8 + 0.1
    })
    .label({ text: 'name', fontSize: 10, fontWeight: 'bold' })
    .label({
      text: (d, i, data) => (i < data.length - 3 ? d.value : ''),
      fontSize: 9,
      dy: 12
    })
    .animate('enter', { type: 'waveIn' })
    .legend(false)

  refLeftChatInstance.render()
}
const setRightChartData = (data) => {
  refRightChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  refRightChatInstance
    .interval()
    .data({
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/fb9db6b7-23a5-4c23-bbef-c54a55fee580.csv',
      format: 'csv'
    })
    .transform({ type: 'sortX', reverse: true })
    .encode('x', 'letter')
    .encode('y', 'frequency')
    .axis('y', { labelFormatter: '.0%' })
    .label({
      text: 'frequency',
      formatter: '.1%',
      textAlign: (d) => (+d.frequency > 0.008 ? 'right' : 'start'),
      fill: (d) => (+d.frequency > 0.008 ? '#fff' : '#000'),
      dx: (d) => (+d.frequency > 0.008 ? -5 : 5)
    })
  refRightChatInstance.render()
}
onMounted(() => {
  initData()
  chartInit()
  setLeftChartData()
  // setRightChartData()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.part-content {
  height: 100%;
  width: 100%;
  display: flex;
  .left {
    height: 600px;
    width: 50%;
  }
  .right {
    height: 600px;
    width: 50%;
  }
}
</style>
