<template>
  <span :style="fontCss">
    <span v-if="symbol">{{ symbol }}</span>
    <span>{{ formattedNumber }}</span>
    <span v-if="unit">{{ unit }}</span>
  </span>
</template>

<script setup>
import { computed, watch } from 'vue';

const props = defineProps({
  value: {
    type: [String, Number],
    required: true,
  },
  isAmount: {
    type: Boolean,
    default: false,
  },
  isPercent: {
    type: Boolean,
    default: false,
  },
  isInChart: {
    type: Boolean,
    default: false,
  },
  isBig: {
    type: Boolean,
    default: false,
  },
  fontFamily: {
    type: String,
    default: 'MiSans-Bold',
  },
  clearFont: {
    type: Boolean,
    default: false,
  },
  style: {
    type: Object,
    default: () => ({}),
  }
});

const showAmount = computed(() => {
  console.log('showAmount:', props.isAmount, props.value, /^[+\-]/.test(props.value));
  return /^[+\-]/.test(props.value) ? false : props.isAmount;
})

const fontCss = computed(() => {
  return props.clearFont ? {...props.style} : {...props.style, fontFamily: props.fontFamily };
})

const isScore = computed(() => {
  if(typeof props.value === 'string') {
    if(props.value.indexOf('/') !== -1) {
      return true
    }
  }
  return false
})
const formattedNumber = computed(() => {
  if(isScore.value) {
    let arr = props.value.split('/')
    return arr[0] + ' / ' + arr[1] 
  }
  let num = props.value//Math.abs(props.value);
  if (props.isPercent && !showAmount.value) {
    num /= 100;
    return num.toFixed(2) + '%';
  }
  if (!props.isBig) return props.value.toLocaleString();
  if ((num >= 1e8 || num <= -1e8) && !showAmount.value && !props.isPercent) {
    num /= 1e8;
    return num.toFixed(2) + '亿';
  } else if ((num >= 1e4 || num <= -1e4) && !showAmount.value && !props.isPercent) {
    num /= 1e4;
    return num.toFixed(2) + '万';
  } else {
    return num.toLocaleString();
  }
});

const symbol = computed(() => {
  if (showAmount.value && props.isInChart && !isScore.value) {
    return '￥';
  } else {
    return '';
  }
});

const unit = computed(() => {
  if (showAmount.value && !props.isInChart && !isScore.value) {
    return '元';
  } else {
    return ''
  }
});

watch(
  () => props.value,
  (newValue) => {
    if (!Number.isFinite(newValue)) {
      console.warn('Number component value must be a finite number');
    }
  }
);
</script>

<style scoped></style>

<style src="./result.css"></style>
