<template>
  <van-nav-bar title="icon" />
  <van-tabs v-model:active="active">
    <van-tab title="用法示例" name="1">
      <div class="h2">基础用法</div>
      <div class="wrapper">
        <van-icon name="chat-o" />
      </div>

      <div class="h2">使用图片 URL</div>
      <div class="wrapper">
        <van-icon name="https://fastly.jsdelivr.net/npm/@vant/assets/icon-demo.png" />
      </div>

      <div class="h2">徽标提示</div>
      <div class="wrapper">
        <van-space wrap>
          <van-icon name="chat-o" dot />
          <van-icon name="chat-o" badge="9" />
          <van-icon name="chat-o" badge="99+" />
        </van-space>
      </div>

      <div class="h2">图标颜色</div>
      <div class="wrapper">
        <van-space wrap>
          <van-icon name="cart-o" color="#1989fa" />
          <van-icon name="fire-o" color="#ee0a24" />
        </van-space>
      </div>

      <div class="h2">图标大小</div>
      <div class="wrapper">
        <van-space wrap>
          <!-- 不指定单位，默认使用 px -->
          <van-icon name="chat-o" />
          <!-- 指定使用 rem 单位 -->
          <van-icon name="chat-o" size="3rem" />
        </van-space>
      </div>
    </van-tab>
    <van-tab title="基础图标" name="2">
      <div class="outer">
        <van-space wrap>
          <div class="icon-wrapper" v-for="item in icons.basic" :key="item" @click="onIconClick(item)">
            <van-icon :name="item" />
            <div class="text">{{ item }}</div>
          </div>
        </van-space>
      </div>
    </van-tab>
    <van-tab title="线框风格" name="3">
      <div class="outer">
        <van-space wrap>
          <div class="icon-wrapper" v-for="item in icons.outline" :key="item" @click="onIconClick(item)">
            <van-icon :name="item" />
            <div class="text">{{ item }}</div>
          </div>
        </van-space>
      </div>
    </van-tab>
    <van-tab title="实底风格" name="4">
      <div class="outer">
        <van-space wrap>
          <div class="icon-wrapper" v-for="item in icons.filled" :key="item" @click="onIconClick(item)">
            <van-icon :name="item" />
            <div class="text">{{ item }}</div>
          </div>
        </van-space>
      </div>
    </van-tab>
  </van-tabs>
</template>
<script setup>
import { ref } from 'vue'
import { showNotify } from '@design-middle-center/fuse-design-mobile'

const active = ref('1')

const icons = ref({
  basic: [
    'arrow',
    'arrow-left',
    'arrow-up',
    'arrow-down',
    'arrow-double-left',
    'arrow-double-right',
    'success',
    'cross',
    'plus',
    'minus',
    'fail',
    'circle'
  ],
  outline: [
    'location-o',
    'like-o',
    'star-o',
    'phone-o',
    'setting-o',
    'fire-o',
    'coupon-o',
    'cart-o',
    'shopping-cart-o',
    'cart-circle-o',
    'friends-o',
    'comment-o',
    'gem-o',
    'gift-o',
    'point-gift-o',
    'send-gift-o',
    'service-o',
    'bag-o',
    'todo-list-o',
    'balance-list-o',
    'close',
    'clock-o',
    'question-o',
    'passed',
    'add-o',
    'gold-coin-o',
    'info-o',
    'play-circle-o',
    'pause-circle-o',
    'stop-circle-o',
    'warning-o',
    'phone-circle-o',
    'music-o',
    'smile-o',
    'thumb-circle-o',
    'comment-circle-o',
    'browsing-history-o',
    'underway-o',
    'more-o',
    'video-o',
    'shop-o',
    'shop-collect-o',
    'share-o',
    'chat-o',
    'smile-comment-o',
    'vip-card-o',
    'award-o',
    'diamond-o',
    'volume-o',
    'cluster-o',
    'wap-home-o',
    'photo-o',
    'gift-card-o',
    'expand-o',
    'medal-o',
    'good-job-o',
    'manager-o',
    'label-o',
    'bookmark-o',
    'bill-o',
    'hot-o',
    'hot-sale-o',
    'new-o',
    'new-arrival-o',
    'goods-collect-o',
    'eye-o',
    'delete-o',
    'font-o',
    'contact-o',
    'notes-o',
    'records-o',
    'cash-back-record-o',
    'newspaper-o',
    'discount-o',
    'completed-o',
    'user-o',
    'description-o',
    'balance-o',
    'refund-o',
    'birthday-cake-o',
    'orders-o',
    'tv-o',
    'envelop-o',
    'flag-o',
    'flower-o',
    'filter-o',
    'bar-chart-o',
    'chart-trending-o',
    'brush-o',
    'bullhorn-o',
    'hotel-o',
    'cashier-o',
    'warn-o',
    'calendar-o',
    'bulb-o',
    'user-circle-o',
    'desktop-o',
    'apps-o',
    'home-o',
    'back-top',
    'search',
    'points',
    'edit',
    'qr',
    'qr-invalid',
    'closed-eye',
    'down',
    'scan',
    'revoke',
    'free-postage',
    'certificate',
    'logistics',
    'after-sale',
    'exchange',
    'upgrade',
    'ellipsis',
    'sign',
    'failure',
    'ecard-pay',
    'peer-pay',
    'balance-pay',
    'credit-pay',
    'debit-pay',
    'cash-on-deliver',
    'other-pay',
    'tosend',
    'pending-payment',
    'paid',
    'aim',
    'idcard',
    'replay',
    'shrink',
    'shield-o',
    'guide-o',
    'cash-o',
    'link-o',
    'miniprogram-o',
    'list-switch',
    'list-switching'
  ],
  filled: [
    'location',
    'like',
    'star',
    'phone',
    'setting',
    'fire',
    'coupon',
    'cart',
    'shopping-cart',
    'cart-circle',
    'friends',
    'comment',
    'gem',
    'gift',
    'point-gift',
    'send-gift',
    'service',
    'bag',
    'todo-list',
    'balance-list',
    'clear',
    'clock',
    'question',
    'checked',
    'add',
    'gold-coin',
    'info',
    'play-circle',
    'pause-circle',
    'stop-circle',
    'warning',
    'phone-circle',
    'music',
    'smile',
    'thumb-circle',
    'comment-circle',
    'browsing-history',
    'underway',
    'more',
    'video',
    'shop',
    'shop-collect',
    'share',
    'chat',
    'smile-comment',
    'vip-card',
    'award',
    'diamond',
    'volume',
    'cluster',
    'wap-home',
    'photo',
    'gift-card',
    'expand',
    'medal',
    'good-job',
    'manager',
    'label',
    'bookmark',
    'bill',
    'hot',
    'hot-sale',
    'new',
    'new-arrival',
    'goods-collect',
    'eye',
    'delete',
    'font',
    'contact',
    'notes',
    'records',
    'cash-back-record',
    'newspaper',
    'discount',
    'completed',
    'user',
    'description',
    'wechat',
    'wechat-pay',
    'wechat-moments',
    'qq',
    'alipay',
    'weibo',
    'photograph',
    'youzan-shield',
    'umbrella-circle',
    'bell',
    'printer',
    'map-marked',
    'card',
    'add-square',
    'live',
    'lock',
    'audio',
    'graphic',
    'column',
    'invitation',
    'play',
    'pause',
    'stop',
    'weapp-nav',
    'ascending',
    'descending',
    'bars',
    'wap-nav',
    'enlarge',
    'photo-fail',
    'sort'
  ]
})

const onIconClick = (item) => {
  try {
    navigator.clipboard.writeText(`<van-icon name="${item}" />`);
    showNotify({ type: 'success', message: `复制成功：<van-icon name="${item}" />` });
  } catch (err) {
    showNotify({ type: 'error', message: `复制失败${err}` });
  }
}
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}

.outer{
  padding: 0 16px;
  margin-top: 10px;
}
.icon-wrapper {
  width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 8px;
  cursor: pointer;
  .text {
    text-align: center;
    width: 100%;
    font-size: 12px;
  }
  &:active {
    background-color: #eee;
  }
}
:deep(.van-icon) {
  font-size: 40px;
}
</style>
