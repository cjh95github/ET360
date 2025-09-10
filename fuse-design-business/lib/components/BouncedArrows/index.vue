<template>
  <div class="bounced-arrows" :class="arrowBoxClass.boxClassName">
    <div class="arrow arrow-02" :class="{ visible: showSecondArrow }">
      <img
        class="arrow-img"
        :src="arrowSrc.firArrow"
        :preview="false"
        alt="Bouncing navigation arrow 2"
      />
    </div>
    <div class="arrow arrow-01" :class="{ visible: showFirstArrow }">
      <img
        class="arrow-img"
        :src="arrowSrc.secArrow"
        :preview="false"
        alt="Bouncing navigation arrow 1"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'

export default defineComponent({
  name: 'BouncedArrows',
  props: {
    arrowBoxClass: {
      type: Object,
      default: () => ({})
    },
    arrowSrc: {
      type: Object,
      default: () => ({})
    },
  },
  setup() {
    const showFirstArrow = ref(false);
    const showSecondArrow = ref(false);

    onMounted(() => {
      setInterval(() => {
        showFirstArrow.value = true;
        showSecondArrow.value = false;

        setTimeout(() => {
          showSecondArrow.value = true;
        }, 500);

        setTimeout(() => {
          showFirstArrow.value = false;
          showSecondArrow.value = false;
        }, 2000);
      }, 3000);
    });

    return {
      showFirstArrow,
      showSecondArrow
    }
  }
})
</script>

<style scoped lang="scss">
/* 其他样式 */
.bounced-arrows {
  
  position: absolute;
  left: 50%;
  bottom: 1rem;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  z-index: 101;
  &.bgGray{
    background-color: #666;
  }
  &.padding-20{
    padding: 0.2rem;
  }
  .arrow {
    line-height: normal;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 0.48rem;
    color: #fff;
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 0.5s, transform 0.5s;
    &.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .arrow-img{
      width: 0.44rem;
    }
  }
}
</style>