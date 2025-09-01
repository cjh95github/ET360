<!--项目使用组件分布-->
<template>
  <div class="part-header">
    <h1>PV/UV数据统计</h1>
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
import axios from 'axios';
const refLeftChat = ref(null)
const refRightChat = ref(null)
let refLeftChatInstance = reactive(null)
let refRightChatInstance = reactive(null)
const dateData = [
  { date: '2023-08-01', pv: 1000, uv: 800, appName: '星途国内官网' },
  { date: '2023-08-02', pv: 1170, uv: 900, appName: '星途国内官网' },
  { date: '2023-08-03', pv: 660, uv: 500, appName: '星途国内官网' },
  { date: '2023-08-04', pv: 1030, uv: 700, appName: '星途国内官网' },
  { date: '2023-08-05', pv: 1200, uv: 950, appName: '星途国内官网' },
  { date: '2023-08-06', pv: 950, uv: 600, appName: '星途国内官网' },
  { date: '2023-08-07', pv: 1300, uv: 1000, appName: '星途国内官网'},

  { date: '2023-08-01', pv: 800, uv: 600, appName: '星途海外官网' },
  { date: '2023-08-02', pv: 900, uv: 700, appName: '星途海外官网' },
  { date: '2023-08-03', pv: 700, uv: 400, appName: '星途海外官网' },
  { date: '2023-08-04', pv: 1100, uv: 800, appName: '星途海外官网' },
  { date: '2023-08-05', pv: 1150, uv: 850, appName: '星途海外官网' },
  { date: '2023-08-06', pv: 1000, uv: 650, appName: '星途海外官网' },
  { date: '2023-08-07', pv: 1250, uv: 900, appName: '星途海外官网' },

  { date: '2023-08-01', pv: 600, uv: 400, appName: '星途APP' },
  { date: '2023-08-02', pv: 700, uv: 500, appName: '星途APP' },
  { date: '2023-08-03', pv: 500, uv: 300, appName: '星途APP' },
  { date: '2023-08-04', pv: 800, uv: 600, appName: '星途APP' },
  { date: '2023-08-05', pv: 850, uv: 650, appName: '星途APP' },
  { date: '2023-08-06', pv: 750, uv: 450, appName: '星途APP' },
  { date: '2023-08-07', pv: 900, uv: 700, appName: '星途APP' }

];
const chartInit = () => {
  refLeftChatInstance = new Chart({
    container: refLeftChat.value,
    autoFit: false,
    width: refLeftChat.value.offsetWidth,
  })
  refRightChatInstance = new Chart({
    container: refRightChat.value,
    autoFit: false,
    width: refRightChat.value.offsetWidth,
  })
}
const destroyChart = () => {
  refLeftChatInstance.destroy()
  refRightChatInstance.destroy()
}
const setLeftChartData = (data) => {
  //refLeftChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  refLeftChatInstance.data(dateData);

  getData().then(
    (res) => {
      console.log('res', res);
      const chartData = res.data.data.data[0].map(item => ({
        appName: item.appName,
        pv: item.pv,
        uv: item.uv
      }));
      console.log('chartData', chartData);
    }
  )

  refLeftChatInstance
    .line()
    .encode('y', 'pv')
    .encode('x', 'date')
    .encode('color', 'appName')
    .legend('color', { position: 'bottom' })
    .animate('enter', { type: 'fadeIn' })
    //.encode('shape', 'smooth')
    
    refLeftChatInstance
    .point()
    .encode('y', 'pv')
    .encode('x', 'date')
    .encode('color', 'appName')
    .legend('color', { position: 'bottom' })
    .animate('enter', { type: 'fadeIn' })
    .encode('shape', 'circle')
    // .label({
    //   text: (d) => d.pv,
    //   dy: -10,
    //   fontSize: 10,
    //   fill: '#000'
    // })
    .tooltip(false)
    
    
    
    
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

async function getData() {
  try {

    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getPageOverview  ', {
      "dateRange": ["20250812", "20250821"],
      "pageSize": 30,
      "pageNum": 1
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

onMounted(() => {
  chartInit()
  setLeftChartData()
  setRightChartData()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.part-header {
  h1 {
    padding: 8px;
  }
}

.part-content {
  position: relative;
  height: 100%;
  width: 100%;
//  display: flex;
  padding-top: 8px;

  .left {
    height: 600px;
    width: 100%;
  }

  .right {
    height: 600px;
    width: 100%;
  }
}
</style>
