<!--项目使用组件分布-->
<template>
  <div class="part-header">
    <p class="part-header-title">趋势分析（{{ formattedDate }}）</p>
    <div class="part-header-filter-time">
      <p class="basic-text">时间：</p>
      <!-- 选项卡组 -->
      <div class="tab-group">
        <a-radio-group v-model:value="activeTabIndex" @change="chooseOneChartDate" name="radioGroup">
          <a-radio-button v-for="(tab, index) in timeTabs" :key="index" :value="index">{{ tab.label }}</a-radio-button>
        </a-radio-group>
      </div>

      <!-- 日期输入框 -->
      <div class="date-input-container" style="margin-left: 24px;">
        <div class="date-title">区间选择</div>
        <RangePicker v-model:value="valueDate" @change="datechange" :locale="locale" :format="dateFormat"
          :disabledDate="disabledDate" />

      </div>
    </div>

    <div class="part-header-filter-time">
      <p class="basic-text">项目选择：</p>
      <a-select :getPopupContainer="trigger => trigger.parentNode" mode="tag" ref="select" v-model:value="fromDataLable"
        style="font-family: PingFang SC !important;width: 174px;font-size: 14px; color:#9797B5" class="select-from"
        :options="options1" @change="handleChangeFrom"></a-select>


      <div style="width: 1px;height: 16px;background: #F0F0F0;margin-left: 24px;margin-right: 16px;"></div>

      <p class="basic-text">比较对象：</p>
      <a-select :deselect="handleDeselect" :getPopupContainer="trigger => trigger.parentNode"
        v-model:value="valueCompare" mode="tags" style="min-width: 174px;" placeholder="比较项目选择" :options="options2"
        @change="handleChangeCompare"></a-select>
    </div>


  </div>

  <!-- 总体数据折线图 -->
  <div class="part-content-chat" style="margin-top: 16px;">
    <div class="part-content-one">

      <div class="one-title">
        <div class="one-check">
          <button v-for="(title, index) in oneTitles"
            :class="['one-item-title', { 'one-item-title-check': oneTitleIndex === index }]" :key="index"
            @click="clickOneTitleItem(index)" :aria-selected="oneTitleIndex === index">
            <div class="one-label">{{ title.label }}</div>
            <div :class="{ 'one-line': index !== oneTitles.length - 1 }"></div>
          </button>
        </div>
        <button v-show="isShowCompare" class="one-compare" v-on:click="showDialogChat1 = false">
          <span class="compare-radio">对比</span>
          <img :src="arrow" style="margin-left: 8px;" />
        </button>
      </div>

      <a-spin :spinning="spinning">
        <div ref="oneChat"></div>
      </a-spin>

    </div>
  </div>

   <!-- 漏斗分析 -->
  <a-spin v-show="!isGouNei" :spinning="spinningPageData">
    <div class="part-content-one" style="margin-top: 16px;">
      <p class="part-header-title" style="font-size: 16px;">漏斗分析</p>
      <div
        v-if="false"
        style="display: flex;flex-direction: row;justify-content: start;align-items: center;margin-top: 20px;gap: 16px;">
        <div class="part-header-title" style="font-size: 14px;">漏斗图形:</div>

        <a-radio-group v-model:value="chart6Type" style="margin-left: 18px;" @change="intervalChart6Type">
          <a-radio value="funnel" style="color:#383874;font-size: 14px;font-weight: 300;">漏斗图</a-radio>
          <a-radio value="sankey" style="color:#383874;font-size: 14px;font-weight: 300;">桑基图</a-radio>
        </a-radio-group>

      </div>


      <div
        style="display: flex;flex-direction: row;justify-content: start;align-items: center;margin-top: 20px;gap: 16px;">
        <div class="part-header-title" style="font-size: 14px;">漏斗配置:</div>

        <div style="display: flex;flex-direction: row;justify-content: start;align-items: center">
          <div
            style="font-size: 12px;justify-content: center;display: flex;align-items: center;margin-left: 16px;margin-right: 16px;width: 20px;height: 20px;background-color: #176BF8;border-radius: 10px;color: #fff;">
            1</div>
          <a-select :getPopupContainer="trigger => trigger.parentNode" mode="tag" ref="select"
            v-model:value="pageValue1"
            placeholder="页面选择"
            style="font-family: PingFang SC !important;width: 174px;font-size: 14px; color:#9797B5" class="select-from"
            :options="pageData" @focus="focusFrom" @change="handleChangePage1"></a-select>
        </div>

        <div style="display: flex;flex-direction: row;justify-content: start;align-items: center">
          <div
            style="font-size: 12px;justify-content: center;display: flex;align-items: center;margin-left: 16px;margin-right: 16px;width: 20px;height: 20px;background-color: #176BF8;border-radius: 10px;color: #fff;">
            2</div>
          <a-select :getPopupContainer="trigger => trigger.parentNode" mode="tag" ref="select"
            v-model:value="pageValue2"
            placeholder="页面选择"
            style="font-family: PingFang SC !important;width: 174px;font-size: 14px; color:#9797B5" class="select-from"
            :options="pageData" @focus="focusFrom" @change="handleChangePage2"></a-select>
        </div>

        <div style="display: flex;flex-direction: row;justify-content: start;align-items: center">
          <div
            style="font-size: 12px;justify-content: center;display: flex;align-items: center;margin-left: 16px;margin-right: 16px;width: 20px;height: 20px;background-color: #176BF8;border-radius: 10px;color: #fff;">
            3</div>
          <a-select :getPopupContainer="trigger => trigger.parentNode" mode="tag" ref="select"
            v-model:value="pageValue3"
            placeholder="页面选择"
            style="font-family: PingFang SC !important;width: 174px;font-size: 14px; color:#9797B5" class="select-from"
            :options="pageData" @focus="focusFrom" @change="handleChangePage3"></a-select>
        </div>
      </div>
      <div style="border-top: 1px dashed #DBDFF1;height: 1px;width: 100%; margin-top: 16px;"></div>

      <div style="width: 100%;display: flex;flex-direction: row-reverse;margin: 16px;gap: 16px;">
        <a-button style="margin-right: 16px;" @click="resetPageData">重置</a-button>
        <a-button type="primary" @click="checkPageData">查询</a-button>
      </div>
    </div>
  </a-spin>

  <!-- 漏斗分析的图形展示 -->
  <a-spin v-show="!isGouNei" :spinning="spinningPageData1">
    <div class="part-content-one" style="margin-top: 16px;min-height: 384px;">
      <p class="part-header-title" style="font-size: 16px;">图形展示</p>
      <div style="width: 100%;height: 1px;background: #F0F0F0;position:absolute;top:50px;left: 0;right: 0;"></div>

      <div v-show="chart6Type === 'funnel'" class="chat-container" style="margin-top: 16px;width: 100%;"
        ref="intervalChart6"></div>
      <div v-show="chart6Type === 'sankey'" class="chat-container" style="margin-top: 16px;width: 100%;"
        ref="intervalChart7"></div>
    </div>
  </a-spin>

  <!-- 不同页面的用户访问数 -->
  <div class="part-content-one" style="margin-top: 16px;">
    <div class="part-header" style="padding: 0px;min-height: 20px;">
      不同页面的用户访问数
    </div>
    <div style="width: 100%;height: 1px;background: #F0F0F0;position:absolute;top:50px;left: 0;right: 0;"></div>

    <div class="chat-container" style="margin-top: 16px;" ref="intervalChart5"></div>
  </div>

  <!-- 不同纬度的柱状图 -->
  <div class="part-interval-chat" v-show="!isGouNei" style="margin-top: 16px;">
    <!-- 浏览器与设备纬度 -->
    <div class="interval-chart-container">

      <div class="interval-chart-content">
        <div class="interval-chart-header">
          <div class="part-header-title">不同浏览器的用户访问数</div>
          <button v-show="isShowCompare" class="one-compare" v-on:click="showDialogChat1 = false">
            <span class="compare-radio">对比</span>
            <img :src="arrow" style="margin-left: 8px;" />
          </button>
        </div>
        <div class="interval-chart-content-subTitle">浏览器名称</div>

        <div class="chat-container" ref="intervalChart1"></div>

        <div class="interval-chart-content-label">
          <div style="width: 6px;height: 6px;background: #176BF8;"></div>
          用户访问数
        </div>

      </div>

      <div class="interval-chart-content">
        <div class="interval-chart-header">
          <div class="part-header-title">不同设备的用户访问数</div>
          <button v-show="isShowCompare" class="one-compare" v-on:click="showDialogChat1 = false">
            <span class="compare-radio">对比</span>
            <img :src="arrow" style="margin-left: 8px;" />
          </button>
        </div>

        <div class="chat-container" ref="intervalChart2"></div>

      </div>
    </div>
    <!-- 用户数与分辨率纬度 -->
    <div class="interval-chart-container">
      <!-- 过去30分钟活跃用户 -->
      <div class="interval-chart-content">
        <div class="interval-chart-header" style="border-bottom:none">
          <div class="part-header-title-30" style="display: flex;justify-items: center;align-items: center;">
            过去30分种活跃的用户数 <div class="part-header-title-30-num">{{ peopleAll }}</div>
          </div>
          <button v-show="isShowCompare" class="one-compare" v-on:click="showDialogChat1 = false">
            <span class="compare-radio">对比</span>
            <img :src="arrow" style="margin-left: 8px;" />
          </button>
        </div>

        <div class="chat-container" ref="intervalChart3"></div>
      </div>

      <!-- 不同分辨率 -->
      <div class="interval-chart-content">
        <div class="interval-chart-header">
          <div class="part-header-title">不同分辨率的用户访问数</div>
          <button v-show="isShowCompare" class="one-compare" v-on:click="showDialogChat1 = false">
            <span class="compare-radio">对比</span>
            <img :src="arrow" style="margin-left: 8px;" />
          </button>
        </div>
        <div class="interval-chart-content-subTitle">分辨率</div>

        <div class="chat-container" ref="intervalChart4"></div>

        <div class="interval-chart-content-label">
          <div style="width: 6px;height: 6px;background: #176BF8;"></div>
          用户访问数
        </div>
      </div>
    </div>
  </div>

  <!-- 百度统计表格 -->
  <div class="part-baidu-table" v-show="isGouNei" style="margin-top: 16px;">
    <div class="part-table-item">
      <div class="part-baidu-head">Top10 搜索词</div>
      <div class="part-baidu-table-head">
        <div class="part-baidu-table-head-title table-head-title">搜索词</div>
        <div class="table-head-subTitle table-head-title">
          <div>浏览量（PV）</div>
          <div>占比</div>
        </div>
      </div>
      <div v-for="(item, index) in dateDataSingleChat6" :key="index" class="part-baidu-table-head"
        style="margin-top: 8px;">
        <div class="part-baidu-table-head-title table-head-title" style="color: #383874;">{{ item.name }}</div>
        <div class="table-head-subTitle table-head-title" style="color: #383874;">
          <div>{{ item.pv_count }}</div>
          <div>{{ item.pv_ratio }}%</div>
        </div>
      </div>
    </div>
    <div class="part-table-item">
      <div class="part-baidu-head">Top10 来源网站</div>
      <div class="part-baidu-table-head">
        <div class="part-baidu-table-head-title table-head-title">来源网站</div>
        <div class="table-head-subTitle table-head-title">
          <div>浏览量（PV）</div>
          <div>占比</div>
        </div>
      </div>

      <div v-for="(item, index) in dateDataSingleChat7" :key="index" class="part-baidu-table-head"
        style="margin-top: 8px;">
        <div class="part-baidu-table-head-title table-head-title" style="color: #383874;">{{ item.name }}</div>
        <div class="table-head-subTitle table-head-title" style="color: #383874;">
          <div>{{ item.pv_count }}</div>
          <div>{{ item.pv_ratio }}%</div>
        </div>
      </div>
    </div>
    <div class="part-table-item">
      <div class="part-baidu-head">新老访客</div>
      <div class="part-baidu-item3-content">
        <img :src="newOler" style="width: 66px;height: 100%;padding-top: 15px;" />
        <div
          style="height: 100%;display: flex;flex-direction: column;justify-content: space-between;align-items: center;">
          <div
            style="color: #787A7D;font-family: MiSans;font-size: 14px;font-weight: 380;line-height: 24px;text-align: center;">
            新访客</div>
          <div
            style="font-family: MiSans;font-size: 22px;font-weight: 380;line-height: 150%;text-transform: capitalize;letter-spacing: 0em;color: #4DC0F4;">
            {{ dateDataSingleChat8_1.ratio }}%</div>
        </div>
        <div
          style="height: 100%;display: flex;flex-direction: column;justify-content: space-between;align-items: center;">
          <div
            style="color: #787A7D;font-family: MiSans;font-size: 14px;font-weight: 380;line-height: 24px;text-align: center;">
            老访客</div>
          <div
            style="font-family: MiSans;font-size: 22px;font-weight: 380;line-height: 150%;text-transform: capitalize;letter-spacing: 0em;color: #4DC0F4;">
            {{ dateDataSingleChat8_2.ratio }}%</div>
        </div>
      </div>

      <table class="stats-table">
        <tr>
          <td>浏览量</td>
          <td>{{ dateDataSingleChat8_1.pv_count }}</td>
          <td>{{ dateDataSingleChat8_2.pv_count }}</td>
        </tr>
        <tr>
          <td>访客数</td>
          <td>{{ dateDataSingleChat8_1.visitor_count }}</td>
          <td>{{ dateDataSingleChat8_2.visitor_count }}</td>
        </tr>
        <tr>
          <td>跳出率</td>
          <td>{{ dateDataSingleChat8_1.bounce_ratio }}%</td>
          <td>{{ dateDataSingleChat8_2.bounce_ratio }}%</td>
        </tr>
        <tr>
          <td>平均访问时长</td>
          <td>{{ dateDataSingleChat8_1.avg_visit_time }}</td>
          <td>{{ dateDataSingleChat8_2.avg_visit_time }}</td>
        </tr>
        <tr>
          <td>平均访问页数</td>
          <td>{{ dateDataSingleChat8_1.avg_visit_pages }}</td>
          <td>{{ dateDataSingleChat8_2.avg_visit_pages }}</td>
        </tr>
      </table>

    </div>
  </div>

  

 



  <!-- 对比弹窗 -->
  <div class="dialog-container" v-show="showDialogChat1">
    <div class="dialog-content">

    </div>
  </div>

</template>
<script setup>
import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';
import { onMounted, ref, reactive, onBeforeUnmount } from 'vue'
import { Chart } from '@antv/g2'
import axios from 'axios';
import arrow from '@/assets/images/common/arrow.svg';
import { DatePicker } from '@design-middle-center/fuse-design-vue';
import dayjs from 'dayjs';
import newOler from '@/assets/images/newOlder.svg';


const formattedDate = ref(formatDate(new Date()))
const dateFormat = 'YYYY-MM-DD';
const { RangePicker } = DatePicker;
const fromDataLable = ref('');
const chart6Type = ref('funnel')
const isShowCompare = ref(false)

const oneChat = ref(null)
const intervalChart1 = ref(null)
const intervalChart2 = ref(null)
const intervalChart3 = ref(null)
const intervalChart4 = ref(null)
const intervalChart5 = ref(null)
const intervalChart6 = ref(null)
const intervalChart7 = ref(null)
const isGouNei = ref(true);//是否国内数据

let oneChatIns = reactive(null) //折线图实例
let intervalChart1Ins = reactive(null) //柱状图实例1
let intervalChart2Ins = reactive(null) //环图实例2
let intervalChart3Ins = reactive(null) //30分钟活跃用户
let intervalChart4Ins = reactive(null) //分辨率柱状图实例1
let intervalChart5Ins = reactive(null) //不同页面图实例
let intervalChart6Ins = reactive(null) //漏斗分析图
let intervalChart7Ins = reactive(null) //漏斗分析图桑基图
const peopleAll = ref(0)//过去30分钟活跃用户数
let pageData = ref([]);//漏斗图页面数据集合
const spinningPageData = ref(false);
const spinningPageData1 = ref(false);
const pageValue3 = ref(undefined)
const pageValue2 = ref(undefined)
const pageValue1 = ref(undefined)

let pageValueId1 = '';
let pageValueId2 = '';
let pageValueId3 = '';
let steps = [];//用于查询漏斗分析页面集合

const intervalChart6Type = e => {
  console.log("intervalChart6Type", chart6Type.value)
}

const handleChangePage1 = value => {
  pageValueId1 = value
  pageValue1.value = pageData.value.find(item => item.value === pageValueId1).label;
  console.log("pageValue1.value", pageData.value.find(item => item.value === pageValueId1).label)
  if(pageValueId1 == pageValueId2){
    pageValue2.value = '';
    pageValueId2 = ''
  }
  if(pageValueId1 == pageValueId3){
    pageValue3.value = '';
    pageValueId3 = ''
  }
}
const handleChangePage2 = value => {
  pageValueId2 = value
  pageValue2.value = pageData.value.find(item => item.value === pageValueId2).label;
  if(pageValueId2 == pageValueId1){
    pageValue1.value = '';
    pageValueId1 = ''
  }
  if(pageValueId2 == pageValueId3){
    pageValue3.value = '';
    pageValueId3 = ''
  }
}
const handleChangePage3 = value => {
  pageValueId3 = value
  pageValue3.value = pageData.value.find(item => item.value === pageValueId3).label;
  if(pageValueId3 == pageValueId1){
    pageValue1.value = '';
    pageValueId1 = ''
  }
  if(pageValueId3 == pageValueId2){
    pageValue2.value = '';
    pageValueId2 = ''
  }
}

const resetPageData = () => {
  steps.length = 0;
  pageValue3.value = ''
  pageValue2.value = ''
  pageValue1.value = ''
  pageValueId1 = '';
  pageValueId2 = '';
  pageValueId3 = '';
}

const checkPageData = () => {
  steps.length = 0;
  steps.push({
    name: pageValue1.value,
    path: pageValueId1
  });
  steps.push({
    name: pageValue2.value,
    path: pageValueId2
  });
  steps.push({
    name: pageValue3.value,
    path: pageValueId3
  });
  getFunnelReportData()
    .then((res) => {
      dateDataSingleChat9.length = 0;
      console.log("getFunnelReportData:", res.data);

      res.data.response.map(item => {
        dateDataSingleChat9.push({
          text: item.name,
          value: item.activeUsers,
        })
      })
      upChart6Type()
    })

}

/**
 * 初始化图表
 */
const chartInit = () => {
  oneChatIns = new Chart({
    container: oneChat.value,
    autoFit: false,
    width: oneChat.value.offsetWidth,
  });

  intervalChart1Ins = new Chart({
    container: intervalChart1.value,
    autoFit: true,
    margin: 16,
    paddingRight: 30,
  });

  intervalChart2Ins = new Chart({
    container: intervalChart2.value,
    autoFit: true,
    margin: 16,

  });

  intervalChart3Ins = new Chart({
    container: intervalChart3.value,
    autoFit: true,
    margin: 16,
  });

  intervalChart4Ins = new Chart({
    container: intervalChart4.value,
    autoFit: true,
    margin: 16,
    paddingRight: 30,
  });

  intervalChart5Ins = new Chart({
    container: intervalChart5.value,
    autoFit: true,
    width: oneChat.value.offsetWidth,
  });

  intervalChart6Ins = new Chart({
    container: intervalChart6.value,
    autoFit: true,
    width: 600,
  });
  intervalChart7Ins = new Chart({
    container: intervalChart7.value,
    autoFit: true,
    width: 600,
  });
  upChart7Type();

}

const disabledDate = (current) => {
  return current && current >= dayjs().startOf('day');
}


const spinning = ref(false);
const value1 = ref('a');
const valueDate = ref([]);
const valueCompare = ref([]);
const activeTabIndex = ref(0);
const fromData = ref({});

const oneTitleIndex = ref(0);
const showDialogChat1 = ref(false);


const clickOneTitleItem = (index) => {
  if (oneTitleIndex.value !== index) {
    oneTitleIndex.value = index;
    console.log('Clicked title index:', oneTitles.value[oneTitleIndex.value].value);
    //oneChatIns.clear();
    upChartType();
    //upChart1Type();
  }
};

// 更新折线图表类型
const upChartType = () => {
  console.log('Chart type changed to:', oneTitles.value[oneTitleIndex.value].value)
  oneChatIns.clear();
  oneChatIns
    .line()
    .encode('y', oneTitles.value[oneTitleIndex.value].value)
    .encode('x', 'date')
    .scale(
      {
        y: {
          //domainMin: [0, 1200],
          range: [0.95, 0], // 指定值域
        }
      }
    )
    .axis('x', {
      title: '',
      line: true,

    })
    .axis('y', {
      title: '',
      grid: true,
      // gridAreaFill: '#F5F5F5',
      gridStroke: '#000',
      gridOpacity: 3,
      labelFormatter: (text) => {
        if (oneTitles.value[oneTitleIndex.value].value === 'bounce_ratio') {
          return text + '%';
        } else {
          return text;
        }
      }// 仅显示前5个字符
    })
    .style({
      lineWidth: 1,
      connectFill: "#000",
      lineJoin: "round",
      connect: true,
      lineDash: (d) => (d[0].pv_count === -1 ? [4, 4] : null),
    })
    .encode('color', 'appName')
    .animate('enter', { type: 'fadeIn' })
    .tooltip({
      //title: { text: (d) => d.date },
      title: (d) => {
        if (Number(d.date)) {
          return d.date + ":00" + '-' + (Number(d.date)) + ":59"
        } else {
          return d.date;
        }

      },
      items: [{
        field: oneTitles.value[oneTitleIndex.value].value,
        valueFormatter: (sold) => {
          if (oneTitles.value[oneTitleIndex.value].value === 'bounce_ratio') {
            return sold + '%';
          } else {
            return sold;
          }
        }
      }],
    })
    .legend('color', {
      position: 'bottom',
      layout: {
        justifyContent: 'center', // 主轴（水平）居中
      },
      click: (ev) => {
        console.log('Legend item clicked:', ev);
        //upChartType();
      }
    })
  oneChatIns
    .point()
    .encode({
      y: oneTitles.value[oneTitleIndex.value].value,
      x: 'date',
      shape: 'circle',
      shadowBlur: 4,
    })
    .style({
      fill: '#fff',
      strokeWidth: 2,
      lineWidth: 3,
      shadowColor: '#000',
      strokeOpacity: 1,
      shadowColor: () => {
        return '#176BF8';
      },
      shadowBlur: () => {

        return 15;
      },
      shadowOffsetX: () => {
        return 0;
      },
      shadowOffsetY: () => {
        return 0;
      },
      cursor: 'pointer',
    })
    .encode('color', 'appName')
    .legend('color', {
      position: 'bottom',
      layout: {
        justifyContent: 'center', // 主轴（水平）居中
      },
    })
    .tooltip(false)


  if (dateDataSingle[0].pv_count === '--') {
    oneChatIns.scale('x', {
      nice: true,
      domain: [0, 24],
      tickMethod: (min, max, count) => [0, 5, 10, 15, 20,],
      //range: [0, 1], // 指定值域
    })
    oneChatIns.options({
      data: {
        value: dateDataSingle,
        transform: [{
          type: 'filter',
          callback: (d) => {
            return d.pv_count !== '--';
          }
        }]
      },

    });
  } else {
    console.log('scale', 'scale');
    oneChatIns.scale('x', {
      nice: true,
      //tickMethod: (min, max, count) => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],
      //range: [0, 1], // 指定值域
    })
    // 根据date属性升序排序
    const sortedEventsAsc = [...dateDataSingle].sort((a, b) =>
      new Date(a.date) - new Date(b.date)
    );
    oneChatIns.options({
      data: {
        value: sortedEventsAsc,
        transform: [{
          type: 'filter',
          callback: (d) => {
            return d.pv_count !== '--';
          }
        }]
      },

    });
  }

  oneChatIns.render();
}


// 更新浏览器柱状图类型
const upChart1Type = () => {
  intervalChart1Ins.clear();
  intervalChart1Ins.coordinate({
    transform: [{ type: 'transpose' }], // 配置transpose坐标系转置变换
  });
  intervalChart1Ins
    .interval()
    .encode({
      'y': 'visitor_count',
      'x': 'browser',
    })
    .axis('x', {
      title: '',
      line: true,
      lineStroke: "#000",
      lineArrowOffset: 0,
      lineExtension: [0, 0],
      // arrow:false,
      labelStroke: "#1A1A38",
      labelFill: '#1A1A38',
      labelSpacing: 20,
      tickStrokeOpacity: 0,
      labelTextAlign: 'right',
      labelDx: 0,
      size: 80,

      transform: [
        {
          type: 'ellipsis',
          suffix: '...', // 缩略符号
        },
      ],
    })
    .axis('y', {
      title: '',
      tickStrokeOpacity: 0
    })
    .style({
      maxWidth: 20
    })
    .label({
      text: 'visitor_count',
      textAlign: 'start',
      dx: 5,
      fill: "#9797B5"
    })

  intervalChart1Ins.options(
    {
      data: {
        value: dateDataSingleChat1
      },
      height: 250,
    }
  )
  intervalChart1Ins.render();

}

// 更新设备环图类型
const upChart2Type = () => {
  intervalChart2Ins.clear();
  intervalChart2Ins.coordinate({ type: 'theta', outerRadius: 0.8, innerRadius: 0.5 });
  let all_count = dateDataSingleChat2.reduce((total, obj) => {
    // 检查对象是否有该属性，并且属性值是数字
    console.log("obj:", obj)
    if (obj.visitor_count && typeof obj.visitor_count === 'number') {
      return total + obj.visitor_count;
    }
    // 如果属性不存在或不是数字，则不改变总和
    return total;
  }, 0);
  console.log('all_count:', all_count)
  intervalChart2Ins
    .interval()
    .encode({
      'color': 'device',
      'y': 'visitor_count',
    })
    .transform({ type: 'stackY' })
    .legend('color', { position: 'bottom', layout: { justifyContent: 'center' } })
    .label({
      position: 'outside',
      text: (data) => {
        let d = (data.visitor_count / all_count * 100).toFixed(2)
        return `${data.device} : ${d}%`
      },
    })
    .animate('enter', { type: 'waveIn', duration: 1000 });

  intervalChart2Ins.options(
    {
      data: {
        value: dateDataSingleChat2
      },
      height: 340
    }
  )
  intervalChart2Ins.render();

}

//更新过去30分钟活跃用户图类型
const upChart3Type = () => {
  intervalChart3Ins.clear();
  intervalChart3Ins
    .area()
    .encode('y', 'pv_count')
    .encode('x', 'minutes_ago')
    .axis('x', {
      title: '',
      line: true,
    })
    .axis('y', {
      title: '',
      grid: true,
      // gridAreaFill: '#F5F5F5',
      gridStroke: '#000',
      gridOpacity: 3,
    })
    .style({
      fillOpacity: 0.3,
    })
    .encode('color', 'appName')
    .animate('enter', { type: 'fadeIn' })
    .legend('color', {
      position: 'bottom',
      layout: {
        justifyContent: 'center', // 主轴（水平）居中
      },
      click: (ev) => {
        console.log('Legend item clicked:', ev);
        //upChartType();
      }
    })



  dateDataSingleChat3.map(item => {
    peopleAll.value += item.pv_count;
  })

  intervalChart3Ins.options({
    data: {
      value: dateDataSingleChat3,
    },
    height: 320,

  });
  intervalChart3Ins.render();
  // intervalChart3Ins.render();

}

// 更新浏览器柱状图类型
const upChart4Type = () => {
  intervalChart4Ins.clear();
  intervalChart4Ins.coordinate({
    transform: [{ type: 'transpose' }], // 配置transpose坐标系转置变换
  });
  intervalChart4Ins
    .interval()
    .encode({
      'y': 'visitor_count',
      'x': 'resolution',
    })
    .axis('x', {
      title: '',
      line: true,
      lineStroke: "#000",
      lineArrowOffset: 0,
      lineExtension: [0, 0],
      // arrow:false,
      labelStroke: "#1A1A38",
      labelFill: '#1A1A38',
      labelSpacing: 10,
      tickStrokeOpacity: 0,
      labelTextAlign: 'right',
      labelDx: 0,
      size: 100,

      transform: [

      ],
    })
    .axis('y', {
      title: '',
      tickStrokeOpacity: 0
    })
    .style({
      maxWidth: 20
    })
    .label({
      text: 'visitor_count',
      textAlign: 'start',
      dx: 5,
      fill: "#9797B5"
    })

  intervalChart4Ins.options(
    {
      data: {
        value: dateDataSingleChat4.slice(0, 6),
      },
      height: 250,
    }
  )
  intervalChart4Ins.render();

}

// 更新不同页面访客面积图类型
const upChart5Type = () => {
  ///console.log('Chart type changed to:', oneTitles.value[oneTitleIndex.value].value)
  intervalChart5Ins.clear();
  intervalChart5Ins
    .interval()
    .encode('y', 'pv_count')
    .encode('x', isGouNei.value ? 'name' : 'pageUrl')
    .axis('x', {
      title: '',
      line: true,
      labelFormatter: (datum, index, data) => {
        return datum.length > 8 ? `...${datum.slice(-12)}` : datum;
      }
    })
    .axis('y', {
      title: '',
      grid: true,
      // gridAreaFill: '#F5F5F5',
      gridStroke: '#000',
      gridOpacity: 3,
    })
    .style({
      fillOpacity: 0.3,
    })
    //.encode('color', 'pageUrl')
    .animate('enter', { type: 'fadeIn' })
    .legend('color', {
      itemLabelText: (datum, index, data) => index === 0 ? '总计' : dateDataSingleChat5[index].pageUrl,
      position: 'bottom',
      layout: {
        justifyContent: 'center', // 主轴（水平）居中
      },
      click: (ev) => {
        console.log('Legend item clicked:', ev);
        //upChartType();
      }
    })

  console.log("dateDataSingleChat5_1", dateDataSingleChat5_1);
  intervalChart5Ins.options({
    data: {
      value: isGouNei.value ? dateDataSingleChat5_1.slice(0, 8) : dateDataSingleChat5.slice(0, 8),
      transform: [{
        type: 'filter',
        callback: (d) => {
          return d.pv_count !== '--';
        }
      }]
    },

  });
  intervalChart5Ins.render();
}

const upChart6Type = () => {
  intervalChart6Ins.clear();

  const r = (start, end) => `${(((start - end) / start) * 100).toFixed(2)} %`;

  intervalChart6Ins.coordinate({
    transform: [{ type: 'transpose' }],
  });
  const encodeX = 'text';
  const encodeY = 'value';
  intervalChart6Ins
    .interval()
    .data(dateDataSingleChat9)
    .transform({ type: 'symmetryY' })
    .axis(false)
    .legend(false)
    .encode('x', encodeX)
    .encode('y', encodeY)
    .encode('color', encodeX)
    .encode('shape', 'funnel')
    .scale('x', { paddingOuter: 0, paddingInner: 0 })
    .label({
      text: (d) => `${d[encodeX]}
${d[encodeY]}`,
      position: 'inside',
      fontSize: 14,
    })
    .style({
      maxHeight: 3,
      columnWidthRatio: 0.9,
      fill: (d, index, data, column) => {
        if (index == 0) {
          return '#176BF8'
        } else if (index == 1) {
          return '#67A8F9'
        } else if (index == 2) {
          return '#88D4FC'
        }
      }
    })
    .label({
      text: (d, i) => (i !== 0 ? '_____' : ''),
      // Use div to mock a line.
      position: 'top-right',
      fill: '#aaa',
      dx: 50,
    })
    .label({
      text: (d, i) => (i !== 0 ? '转换率' : ''),
      position: 'top-right',
      textAlign: 'left',
      textBaseline: 'middle',
      fill: '#aaa',
      dx: 60,
    })
    .label({
      text: (d, i, data) =>
        i !== 0 ? r(data[i - 1][encodeY], data[i][encodeY]) : '',
      position: 'top-right',
      textAlign: 'left',
      textBaseline: 'middle',
      fill: '#aaa',
      dx: 60,
      dy: 15,
    });

  intervalChart6Ins
    .connector()
    .data([
      {
        startX: dateDataSingleChat9[0][encodeX],
        startY: dateDataSingleChat9[dateDataSingleChat9.length - 1][encodeX],
        endX: 0,
        endY: (dateDataSingleChat9[0][encodeY] - dateDataSingleChat9[dateDataSingleChat9.length - 1][encodeY]) / 2,
      },
    ])
    .encode('x', 'startX')
    .encode('x1', 'startY')
    .encode('y', 'endX')
    .encode('y1', 'endY')
    .label({
      text: '转换率',
      position: 'left',
      textAlign: 'start',
      textBaseline: 'middle',
      fill: '#aaa',
      dx: 10,
    })
    .label({
      text: r(dateDataSingleChat9[0][encodeY], dateDataSingleChat9[dateDataSingleChat9.length - 1][encodeY]),
      position: 'left',
      textAlign: 'start',
      dy: 15,
      dx: 10,
      fill: '#000',
    })
    .style('stroke', '#aaa')
    .style('markerEnd', false)
    .style('connectLength1', -12)
    .style('offset2', -20);

  intervalChart6Ins.render();
}

const upChart7Type = () => {
  const data = {
    nodes: [
      { id: 'a', key: '首页' },
      { id: 'b', key: '页面1' },
      { id: 'b_1', key: '页面1' },
      { id: 'c', key: '页面2' },
      { id: 'c_1', key: '页面2' },
    ],
    links: [
      { source: 'a', target: 'b', value: 100 },
      { source: 'b', target: 'c', value: 80 },

      { source: 'c', target: 'b_1', value: 80 },
      { source: 'b_1', target: 'c_1', value: 40 },

    ],
  };

  intervalChart7Ins.options({
    type: 'sankey',
    width: 900,
    height: 600,
    data: {
      value: data,
      transform: [
        {
          type: 'custom',
          callback: (data) => ({
            nodes: data.nodes,
            links: data.links,
          }),
        },
      ],
    },
    layout: {
      nodeId: (d) => d.id,
      nodeAlign: 'center',
      nodePadding: 0.03,
      iterations: 25,
    },
    style: {
      labelSpacing: 3,
      labelFontWeight: 'bold',
      linkFillOpacity: 0.2,
      linkFill: '#3F96FF',
    },
  });

  intervalChart7Ins.render();
}


const options1 = ref([]);//选择不同的官网
const options2 = ref([]);//需要对比的官网

function formatDate(date) {
  // 获取年、月、日
  const year = date.getFullYear();
  // 月份从0开始，所以需要加1
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  // 拼接成"YYYY/MM/DD"格式
  return `${year}/${month}/${day}`;
}

/**
 * 
 * @param e 选择 昨天 最近七天 最近一个月
 */
const chooseOneChartDate = (e) => {
  console.log('Selected tab index:', activeTabIndex.value);
  dateRange.length = 0;
  dateRange.push(timeTabs[activeTabIndex.value].value, getPastDate(1));
  chatLineDateChange();
};
const datechange = (dates, dateStrings) => {
  console.log(dates, dateStrings);
  console.log('Selected dates:', dateStrings);
  dateRange.length = 0;
  dateRange.push(dateStrings[0].replace(/-/g, ""), dateStrings[1].replace(/-/g, ""));
  chatLineDateChange();
  // valueDate.value = dateStrings;
};
/**
 * 日期变化 更新数据
 */
const chatLineDateChange = () => {

  getData().then(
    (res) => {
      console.log('res', res);
      chatAllData.length = 0;
      chatAllData.push(...res.data);
      chatAllData.map(item => {
        console.log('item', item);
        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })
      })
      dateDataSingle.length = 0;
      console.log('fromData', fromData.value);
      const index = chatAllData.findIndex(item => item.appId === options1.value[options1Index].value);
      console.log('index', index);
      console.log('chatAllData', chatAllData[index]);

      //针对选择日期时 已经有比较的官网
      if (valueCompare.value) {
        CompareOneChartChange();
      } else {
        dateDataSingle.push(...chatAllData[index].data)
        console.log("dateDataSingle", dateDataSingle)
        //oneChatIns.changeData(dateDataSingle);
        upChartType();
      }
    }
  )

  setIntervalChart1Data();
  setIntervalChart2Data();
  setIntervalChart4Data();
  setIntervalChart5Data();
  setBaiduData1();
};


const focusFrom = () => {
  console.log('focus');
};
let options1Index = 0;
let chooseAppId = '';

/**
 * 
 * @param value 选择不同的官网触发事件
 */
const handleChangeFrom = value => {
  if (valueCompare.value) {
    valueCompare.value = [];
  }

  console.log("选择:",value)
  console.log("option1:",options1.value);
  chooseAppId = value;
  //fromData.value.value = value;
  
  

  const selectedItem = chatAllData.find(item => item.appId === value);
  options1Index = chatAllData.findIndex(item => item.appId === value);
  fromDataLable.value = options1.value[options1Index].label;

  const selectedItem1 = chatAllDataChat1.find(item => item.appId === value);
  const selectedItem2 = chatAllDataChat2.find(item => item.appId === value);
  const selectedItem3 = chatAllDataChat3.find(item => item.appId === value);
  const selectedItem4 = chatAllDataChat4.find(item => item.appId === value);
  const selectedItem5 = chatAllDataChat5.find(item => item.appId === value);
  const selectedItem5_1 = chatAllDataChat5_1.find(item => item.appId === value);

  const selectedItem6 = chatAllDataChat6.value.find(item => item.appId === value);
  const selectedItem7 = chatAllDataChat7.value.find(item => item.appId === value);
  const selectedItem8 = chatAllDataChat8.value.find(item => item.appId === value);

  if (selectedItem) {
    dateDataSingle.length = 0;
    dateDataSingle.push(...selectedItem.data);
    upChartType();
    //oneChatIns.data(dateDataSingle);
    if (selectedItem.appId.includes('guonei')) {
      isGouNei.value = true;
    } else {
      isGouNei.value = false;
    }

    if (selectedItem1) {
      console.log('selectedItem1', selectedItem1);
      dateDataSingleChat1.length = 0;
      dateDataSingleChat1.push(...selectedItem1.data);
      upChart1Type();
    }

    if (selectedItem2) {
      dateDataSingleChat2.length = 0;
      dateDataSingleChat2.push(...selectedItem2.data);
      upChart2Type();
    }

    if (selectedItem3) {
      console.log('selectedItem3', selectedItem3);
      dateDataSingleChat3.length = 0;
      dateDataSingleChat3.push(...selectedItem3.data);
      upChart3Type();
    }

    if (selectedItem4) {
      console.log('selectedItem4', selectedItem4);
      dateDataSingleChat4.length = 0;
      dateDataSingleChat4.push(...selectedItem4.data);
      upChart4Type();
    }

    if (selectedItem5) {
      console.log('selectedItem5', selectedItem5);
      dateDataSingleChat5.length = 0;
      dateDataSingleChat5.push(...selectedItem5.data);
      upChart5Type();
    }

    if (selectedItem5_1) {
      console.log('selectedItem5_1', selectedItem5_1);
      dateDataSingleChat5_1.length = 0;
      dateDataSingleChat5_1.push(...selectedItem5_1.data.data);
      upChart5Type();
    }

    if (selectedItem6) {
      console.log('selectedItem5', selectedItem6);
      dateDataSingleChat6.value.length = 0;
      dateDataSingleChat6.value.push(...selectedItem6.data);
    }

    if (selectedItem7) {
      console.log('selectedItem5', selectedItem6);
      dateDataSingleChat7.value.length = 0;
      dateDataSingleChat7.value.push(...selectedItem7.data);
    }

    if (selectedItem8) {
      console.log('selectedItem8', selectedItem8);
      dateDataSingleChat8_1.value.length = 0;
      dateDataSingleChat8_2.value.length = 0;
      dateDataSingleChat8_1.value = (selectedItem8.data.newVisitor);
      dateDataSingleChat8_2.value = (selectedItem8.data.oldVisitor);
    }
  }
  options2.value.map(item => {
    item.disabled = false;
  });
  options2.value[options1Index].disabled = true;
  console.log('valueCompare', valueCompare.value);
  if (valueCompare.value.includes(value)) {
    const newArr = valueCompare.value.filter(item => item !== value);
    valueCompare.value = newArr;
  }
  setFunnelReport();
};

// 时间选项卡数据
const timeTabs = [
  { label: '昨天', value: getPastDate(1) },
  { label: '最近七天', value: getPastDate(7) },
  { label: '最近一个月', value: getPastDate(30) },

];
const oneTitles = ref([
  { label: '访问量（PV）', value: 'pv_count' },
  { label: '访客数（UV）', value: 'visitor_count' },
  { label: 'IP数', value: 'new_visitor_count' },
  { label: '跳出率', value: 'bounce_ratio' },
])

const handleChangeCompare = () => {
  console.log('selected compare', valueCompare.value);
  CompareOneChartChange();
};
const handleDeselect = (value) => {
  console.log('selected compare', valueCompare.value);
  CompareOneChartChange();
};

// 比较变化 更新数据
function CompareOneChartChange() {
  console.log('selected compare', valueCompare.value);
  dateDataSingle.length = 0;
  console.log("chatAllData", chatAllData);
  console.log('fromData', options1.value[options1Index].value);
  let selectedItem = chatAllData.find(item => item.appId === options1.value[options1Index].value);
  console.log("selectedItem:", selectedItem);
  dateDataSingle.push(...selectedItem.data);
  valueCompare.value.map(item => {
    console.log('item', item);
    const index = chatAllData.findIndex(opt => opt.appId === item);
    console.log('index', index);
    if (index !== -1) {
      console.log("dateDataSingle:", dateDataSingle);
      console.log("chatAllData[index].data:", chatAllData[index].data);
      dateDataSingle.push(...chatAllData[index].data);
    }
  });
  console.log('dateDataSingle', dateDataSingle);
  upChartType();
}


const dateRange = [timeTabs[0].value, getPastDate(1)]; // 默认选择最近昨天

const destroyChart = () => {
  oneChatIns.destroy()
}

const chatAllData = [];//折线图全部数据
const dateDataSingle = [];//折线图用于展示的数据

const chatAllDataChat1 = [];//浏览器柱状图全部数据
const dateDataSingleChat1 = [];//浏览器柱状图用于展示的数据

const chatAllDataChat2 = [];//设备环图全部数据
const dateDataSingleChat2 = [];//设备环图用于展示的数据

const chatAllDataChat3 = [];//过去30分钟活跃用户全部数据
const dateDataSingleChat3 = [];//过去30分钟活跃用户用于展示的数据

const chatAllDataChat4 = [];//分辨率访问用户全部数据
const dateDataSingleChat4 = [];//分辨率访问用户用于展示的数据

const chatAllDataChat5 = [];//不同页面访问用户全部数据
const dateDataSingleChat5 = [];//不同页面访问用户用于展示的数据

const chatAllDataChat5_1 = [];//不同页面访问用户全部数据 百度数据
const dateDataSingleChat5_1 = [];//不同页面访问用户用于展示的数据 百度数据

const chatAllDataChat6 = ref([]);//百度搜索词全部数据
const dateDataSingleChat6 = ref([]);//百度搜索词用于展示的数据

const chatAllDataChat7 = ref([]);//百度来源全部数据
const dateDataSingleChat7 = ref([]);//百度来源用于展示的数据

const chatAllDataChat8 = ref([]);//百度新老访客全部数据
const dateDataSingleChat8_1 = ref({});//百度新访客用于展示的数据
const dateDataSingleChat8_2 = ref({});//百度老访客用于展示的数据

const chatAllDataChat9 = [];//漏斗分析全部数据
const dateDataSingleChat9 = [];//漏斗分析用于展示的数据

const setOneChartData = () => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  getData().then(
    (res) => {
      console.log('res', res);
      chatAllData.length = 0;
      chatAllData.push(...res.data);
      chatAllData.map(item => {
        console.log('item', item);
        options1.value.push({
          value: item.appId,
          label: item.appName,
        })

        options2.value.push({
          value: item.appId,
          label: item.appName,
        })

        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })

      fromData.value = options1.value[0];
      fromDataLable.value = options1.value[0].label;
      console.log('fromData', fromData.value);
      options2.value[0].disabled = true;
      if (options1.value[0].value.includes('guonei')) {
        isGouNei.value = true;
      }

      dateDataSingle.push(...chatAllData[0].data)
      console.log("options1.value", options1.value)
      oneChatIns.data({
        type: 'inline',
        values: [],
      });
      
      upChartType();
    }
  )
}


const setIntervalChart1Data = () => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  chatAllDataChat1.length = 0;
  dateDataSingleChat1.length = 0;
  getIntervalChart1Data().then(
    (res) => {
      //console.log('res', res);
      chatAllDataChat1.length = 0;
      chatAllDataChat1.push(...res.data);
      chatAllDataChat1.map(item => {
        console.log('item', item);
        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })
      dateDataSingleChat1.push(...chatAllDataChat1[0].data)
      //console.log("dateDataSingle", dateDataSingle)
      upChart1Type();
    }
  )

}

const setIntervalChart2Data = () => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  chatAllDataChat2.length = 0;
  dateDataSingleChat2.length = 0;
  getIntervalChart2Data().then(
    (res) => {
      //console.log('res', res);
      chatAllDataChat2.length = 0;
      chatAllDataChat2.push(...res.data);
      chatAllDataChat2.map(item => {
        console.log('item', item);
        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })
      dateDataSingleChat2.push(...chatAllDataChat2[0].data)
      //console.log("dateDataSingle", dateDataSingle)
      upChart2Type();
    }
  )

}

const setIntervalChart3Data = () => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  chatAllDataChat3.length = 0;
  dateDataSingleChat3.length = 0;
  getIntervalChart3Data().then(
    (res) => {
      //console.log('res', res);
      chatAllDataChat3.length = 0;
      chatAllDataChat3.push(...res.data);
      chatAllDataChat3.map(item => {
        console.log('item', item);
        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })
      dateDataSingleChat3.push(...chatAllDataChat3[0].data)
      //console.log("dateDataSingle", dateDataSingle)
      upChart3Type();
    }
  )

}

const setIntervalChart4Data = () => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  chatAllDataChat4.length = 0;
  dateDataSingleChat4.length = 0;
  getIntervalChart4Data().then(
    (res) => {
      //console.log('res', res);
      chatAllDataChat4.length = 0;
      chatAllDataChat4.push(...res.data);
      chatAllDataChat4.map(item => {
        console.log('item', item);
        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })
      dateDataSingleChat4.push(...chatAllDataChat4[0].data)
      //console.log("dateDataSingle", dateDataSingle)
      upChart4Type();
    }
  )

}

const setIntervalChart5Data = () => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  chatAllDataChat5.length = 0;
  dateDataSingleChat5.length = 0;
  dateDataSingleChat5_1.length = 0;
  //谷歌数据
  getIntervalChart5Data().then(
    (res) => {
      //console.log('res', res);
      chatAllDataChat5.length = 0;
      chatAllDataChat5.push(...res.data);
      chatAllDataChat5.map(item => {
        console.log('item', item);
        item.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })
      dateDataSingleChat5.push(...chatAllDataChat5[0].data)
      //console.log("dateDataSingle", dateDataSingle)
      upChart5Type();
    }
  )

  //百度数据
  getIntervalChart5BaiduData().then(
    (res) => {
      console.log('百度数据res', res);
      chatAllDataChat5_1.length = 0;
      chatAllDataChat5_1.push(...res.data);
      chatAllDataChat5_1.map(item => {
        console.log('chatAllDataChat5_1', item);
        item.data.data.map(child => {
          child.appName = item.appName;
          child.appId = item.appId;
        })

      })
      dateDataSingleChat5_1.push(...chatAllDataChat5_1[0].data.data)
      //console.log("dateDataSingle", dateDataSingle)
      upChart5Type();
    }
  )

}

const setBaiduData1 = () => {
  getBaiduData1().then(
    (res) => {
      chatAllDataChat6.value.length = 0;
      dateDataSingleChat6.value.length = 0;
      chatAllDataChat6.value.push(...res.data);
      dateDataSingleChat6.value.push(...chatAllDataChat6.value[0].data);
    }
  )

  getBaiduData2().then(
    (res) => {
      chatAllDataChat7.value.length = 0;
      dateDataSingleChat7.value.length = 0;
      chatAllDataChat7.value.push(...res.data);
      dateDataSingleChat7.value.push(...chatAllDataChat7.value[0].data);
    }
  )

  getBaiduData3().then(
    (res) => {
      chatAllDataChat8.value.length = 0;
      dateDataSingleChat8_1.value.length = 0;
      dateDataSingleChat8_2.value.length = 0;
      chatAllDataChat8.value.push(...res.data);
      dateDataSingleChat8_1.value = (chatAllDataChat8.value[0].data.newVisitor);
      dateDataSingleChat8_2.value = (chatAllDataChat8.value[0].data.oldVisitor);

      console.log('dateDataSingleChat8_1', dateDataSingleChat8_1.value);

    }
  )

}

const setFunnelReport = () => {
  getPathData()
    .then((res) => {
      console.log('getPathData', res.data);
      if (res.data) {
        res.data.data.map(item => {
          pageData.value.push({
            value: item.path,
            label: item.name,
            disabled: false
          })
        });
      }

    })
}

async function getFunnelReportData() {
  try {
    spinningPageData1.value = true;
    console.log('appId', chooseAppId)
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getFunnelReport', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
      "appId": chooseAppId,
      "steps": steps,
    }); // 替换为你的API端点
    spinningPageData1.value = false;
    const data = response.data;
    // 处理数据
    console.log('getFunnelReportData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

/**
 * 获取用于分析的漏斗页面数据
 */
async function getPathData() {
  try {
    spinningPageData.value = true;
    console.log('appId', chooseAppId)
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getPathData', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
      "appId": chooseAppId,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    spinningPageData.value = false;
    console.log('getPathData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

/**
 * 获取新老访客数据
 */
async function getBaiduData3() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getVisitorDetail', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getVisitorDetail', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

/**
 * 获取搜索词和来源网站
 */
async function getBaiduData2() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getTopValue', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
      "type": "SOURCE",
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getTopValue', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


/**
 * 获取搜索词和来源网站
 */
async function getBaiduData1() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getTopValue', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
      "type": "SEARCHKEY",
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getTopValue', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


/**
 * 获取不同页面面积图数据
 */
async function getIntervalChart5Data() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getPageData', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getBrowserData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


/**
 * 获取不同页面面积图数据
 */
async function getIntervalChart5BaiduData() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getPageOverview', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getBrowserData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


/**
 * 获取分辨率柱状图数据 浏览器
 */
async function getIntervalChart4Data() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getResolutionData', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getBrowserData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

/**
 * 获取过去30分钟活跃用户 
 */
async function getIntervalChart3Data() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getLast30MinutesData', {}); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getLast30MinutesData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}



/**
 * 获取设备环图数据 
 */
async function getIntervalChart2Data() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getDeviceData', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getDeviceData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}



/**
 * 获取柱状图数据 浏览器
 */
async function getIntervalChart1Data() {
  try {
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getBrowserData', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log('getBrowserData', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


/**
 * 获取折线图数据 包括整体数据
 */
async function getData() {
  try {
    spinning.value = true;
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getBaseData', {
      //"dateRange": ["20250901", "20250930"],
      "dateRange": dateRange,
    }); // 替换为你的API端点
    const data = response.data;
    // 处理数据
    console.log(data);
    spinning.value = false;
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}
/**
   * 获取过去指定天数的日期
   * @param {number} daysAgo - 过去的天数，0表示今天，1表示昨天，以此类推
   * @returns {string} 格式化后的日期字符串，格式为YYYYMMDD
   */
function getPastDate(daysAgo = 1) {
  // 验证输入
  if (typeof daysAgo !== 'number' || daysAgo < 0 || !Number.isInteger(daysAgo)) {
    console.error('参数必须是非负整数');
    return '';
  }

  // 创建当前日期对象
  const today = new Date();

  // 计算目标日期（当前时间减去指定天数的毫秒数）
  const targetDate = new Date(today.getTime() - daysAgo * 24 * 60 * 60 * 1000);

  // 获取年、月、日
  const year = targetDate.getFullYear();
  // 月份从0开始，所以需要加1
  const month = targetDate.getMonth() + 1;
  const day = targetDate.getDate();

  // 格式化月份和日期为两位数，不足的前面补0
  const formattedMonth = String(month).padStart(2, '0');
  const formattedDay = String(day).padStart(2, '0');

  // 拼接成最终格式
  return `${year}${formattedMonth}${formattedDay}`;
}

onMounted(() => {
  chartInit()
  setOneChartData()
  setIntervalChart1Data()
  setIntervalChart2Data()
  setIntervalChart3Data()
  setIntervalChart4Data()
  setIntervalChart5Data()
  setBaiduData1()
  setFunnelReport()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.part-content-chat {
  //padding: 16px 0px;
}

.part-baidu-table {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  width: 100%;

  .stats-table {
    width: 100%;
    margin-top: 10px;
    border-collapse: collapse;
    /* 合并单元格边框，避免重复 */
    text-align: center;

    table-layout: fixed;
    /* 文字水平居中 */
    font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 22px;
    text-align: center;
    text-transform: capitalize;
    letter-spacing: 0em;
    font-variation-settings: "opsz" auto;
    color: #787A7D;
  }

  .stats-table td {
    border: 1px solid #F0F0F0;
    /* 表格边框样式 */
    padding: 12px 15px;
    width: 33.33%;
    /* 单元格内边距，增加留白 */
  }

  .part-table-item {
    height: 394px;
    border-radius: 8px;
    background: #fff;
    padding: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .part-baidu-item3-content {
    display: flex;
    flex-direction: row;
    margin: 10px;
    justify-content: space-between;
    align-items: center;
    height: 80px;
  }

  .part-baidu-head {
    width: 100%;
    display: flex;
    font-family: MiSans;
    font-size: 16px;
    font-weight: 380;
    line-height: 24px;
    text-align: center;
    text-transform: capitalize;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    /* 文字色/基础文字 */
    color: #1D2129;
  }

  .part-baidu-table-head {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;

    .table-head-title {
      font-family: MiSans;
      font-size: 14px;
      font-weight: 330;
      line-height: 22px;
      text-align: center;
      text-transform: capitalize;
      letter-spacing: 0em;

      font-variation-settings: "opsz" auto;
      color: #787A7D;
    }

    .table-head-subTitle {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-right: 16px;
    }
  }
}

.chat-container {
  display: flex;

  justify-items: center;
  //background: #176bf8;
  justify-content: center !important;
  flex-direction: row;
  align-items: start;
}

.part-interval-chat {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.interval-chart-container {
  width: 100%;
  height: 405px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;

  .interval-chart-content {
    width: 50%;
    height: 100%;
    background: #fff;
    border-radius: 8px;
    display: flex;
    flex-direction: column;

    .interval-chart-header {
      width: 100%;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: solid 1px #F0F0F0;

      .part-header-title-30 {
        font-family: MiSans;
        font-size: 16px;
        font-weight: 380;
        line-height: 24px;
        text-transform: uppercase;
        letter-spacing: 0em;

        font-variation-settings: "opsz" auto;
        /* 浅色配色/三级标题 */
        color: #737373;
      }

      .part-header-title-30-num {
        font-family: MiSans;
        font-size: 32px;
        font-weight: 380;
        line-height: 150%;
        text-transform: capitalize;
        letter-spacing: 0em;
        margin-left: 12px;
        font-variation-settings: "opsz" auto;
        color: #383874;
      }
    }


    .interval-chart-content-subTitle {
      margin: 16px;
      font-family: MiSans;
      font-size: 14px;
      font-weight: 330;
      line-height: 22px;
      text-align: left;
      text-transform: capitalize;
      letter-spacing: 0em;

      font-variation-settings: "opsz" auto;
      /* 视觉浅色/字体黑4-字体禁用色 */
      color: #9797B5;

      z-index: 0;
    }

    .interval-chart-content-label {
      display: flex;
      width: 100%;
      align-items: center;
      gap: 8px;
      justify-content: center;
      font-family: MiSans;
      font-size: 12px;
      font-weight: 330;
      line-height: 20px;
      text-transform: capitalize;
      letter-spacing: 0em;
      margin-bottom: 16px;
      font-variation-settings: "opsz" auto;
      /* 视觉浅色/字体黑2 */
      color: #383874;
    }
  }
}

.dialog-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  opacity: 1;
  transition: opacity 0.3s ease;
  z-index: 999;

  .dialog-content {
    position: absolute;
    top: 50%;
    left: 50%;
    height: 560px;
    transform: translate(-50%, -50%);
    width: 90%;
    background-color: #fff;
    border-radius: 8px;
    padding: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }
}

.part-content-one {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}

.one-compare {
  width: 80px;
  height: 32px;
  border-radius: 16px;
  padding-left: 20px;
  cursor: pointer;
  background-color: #fff;
  border: 1px solid #C8CBDC;

  outline: none;
  transition: background-color 0.2s;
  align-items: center;
  display: flex;
  font-family: PingFang SC;
  font-size: 14px;
  font-weight: normal;
  line-height: 22px;
  letter-spacing: 0em;

  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 1;
}

.one-compare:hover {
  background-color: #F5F5F5;
  border-color: #3498db;
}

.one-compare:active {
  transform: scale(0.95) translateZ(0);
  //box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
}

.one-item-title {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-items: start;
  justify-content: space-between;
  background-color: #fff;
  border: none;
  outline: none;
  padding-inline: 0px;
  //transition: background-color 0.2s;
}

// .one-item-title:active {
//   //transform: scale(0.95) translateZ(0);
//   //box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
// }

.one-item-title-check {
  background-color: #EFF6FF;
  //border-bottom: 2px solid #2563EB;
}

.one-line {
  width: 1px;
  height: 64px;
  background: #F0F0F0;
}

.one-title {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

}

.one-check {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-items: center;

}

.one-label {
  width: 15vw;
  height: 64px;
  margin-left: 16px;
  font-family: MiSans;
  font-size: 14px;
  font-weight: 380;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;
  cursor: pointer;
  font-variation-settings: "opsz" auto;
  /* 视觉浅色/字体黑2 */
  color: #383874;
  display: flex;
  z-index: 0;
  display: flex;
  align-items: center;
}

.part-header {
  background: #fff;
  width: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;
  padding: 24px;
  border-radius: 8px;

  .part-header-title {
    font-family: MiSans;
    font-size: 16px;
    font-weight: 380;
    line-height: 24px;
    text-align: center;
    text-transform: capitalize;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    /* 文字色/基础文字 */
    color: #1D2129;
  }

  .part-header-filter-time {
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    margin-top: 24px;
  }
}

.date-input-container {
  display: flex;
  flex-direction: row;
  align-items: center;

  .date-title {
    height: 32px;
    font-family: MiSans;
    font-size: 14px;
    font-weight: 380;
    line-height: 22px;
    text-transform: uppercase;
    letter-spacing: 0em;
    align-content: center;
    font-variation-settings: "opsz" auto;
    /* 视觉浅色/字体黑2 */
    color: #383874;
    z-index: 0;
    border: 1px solid #C8CBDC;
    padding: 0px 15px;
    border-right: none;
    border-radius: 4px 0 0 4px;
  }
}





/* 选项卡组（今天、昨天等） */
.tab-group {
  display: flex;
  //border: 1px solid #d1d5db;
  border-radius: 4px;
  overflow: hidden;
  /* 让子元素圆角生效 */
}

.tab {
  height: 32px;
  padding: 0px 16px;
  cursor: pointer;
  background-color: #fff;
  border: none;
  outline: none;
  transition: background-color 0.2s;
  align-items: center;
  display: flex;
  font-family: PingFang SC;
  font-size: 14px;
  font-weight: normal;
  line-height: 22px;
  letter-spacing: 0em;

  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 1;
}

.compare-radio {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: "opsz" auto;
  font-feature-settings: "kern" on;
  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 0;
}

.date-input {
  width: 174px;
  height: 32px;
  padding: 4px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin-left: 16px;
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: "opsz" auto;
  font-feature-settings: "kern" on;
  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 0;
}

/* 选项卡选中状态 */
.tab.active {
  background-color: #eff6ff;
  color: #2563eb;
  border-bottom: 2px solid #2563eb;
}


.basic-text {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 380;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: "opsz" auto;
  /* 视觉浅色/字体黑1 */
  color: #1A1A38;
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

:deep(.ant-btn) {
  font-family: MiSans !important;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: capitalize;
  letter-spacing: 0em;
}
:deep(.ant-btn-primary){
  background-color: #176bf8 !important;
  width: 60px;
  border-radius: 4px;
  align-items: center;
  display: flex;
  justify-content: center;
}
:deep(.ant-btn-default){
    background-color: #fff !important;
  width: 60px;
  border-radius: 4px;
  align-items: center;
  display: flex;
  justify-content: center;
}

:deep(.ant-select-selection-placeholder) {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: "opsz" auto;
  font-feature-settings: "kern" on;
  /* 视觉浅色/字体黑4-字体禁用色 */
  color: #9797B5;
}

:deep(.ant-radio-button-wrapper) {
  border-color: #C8CBDC !important;
  font-family: PingFang SC !important;
  color: #383874;

  span {
    font-family: PingFang SC !important;
    // color: #383874;
    font-size: 14px;
    font-weight: normal;
    line-height: 22px;
    letter-spacing: 0em;
  }
}

:deep(.ant-select-selection-item) {
  color: #383874 !important;
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: capitalize;
  letter-spacing: 0em;

  font-variation-settings: "opsz" auto;
  color: #383874;
}

:deep(.ant-select-item-option-content) {
  font-family: PingFang SC !important;
}

:deep(.ant-picker) {
  border-radius: 0px 4px 4px 0px;
  border: 1px solid #C8CBDC;
}

:deep(.ant-picker .ant-picker-input >input) {
  font-family: PingFang SC !important;
}

:deep(.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled)) {
  color: #176bf8 !important;
  border-color: #176bf8 !important;
}

:deep(.ant-radio-button-wrapper:last-child) {
  border-start-end-radius: 4px;
  border-end-end-radius: 4px;
  //border-left: none !important;
}

:deep(.ant-radio-button-wrapper:first-child) {
  //border-inline-start: 1px solid #d9d9d9;
  border-start-start-radius: 4px;
  border-end-start-radius: 4px;
}

:deep(.ant-select-item) {
  font-family: PingFang SC !important;
}

:deep(.ant-select-selector) {
  font-family: PingFang SC !important;
  font-size: 14px;
  font-weight: 200;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: "opsz" auto;
  font-feature-settings: "kern" on;
  /* 视觉浅色/字体黑4-字体禁用色 */
  color: #9797B5 !important;
  border: 1px solid #C8CBDC;
  border-radius: 4px;

  z-index: 0;
}
</style>
