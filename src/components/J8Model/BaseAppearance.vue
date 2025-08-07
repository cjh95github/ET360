<template>
  <div class="unity-page relative">
    <canvas id="canvas" class="unity-page--contain"></canvas>
    <!-- <div class="mask absolute top-0 left-0 w-full h-full"></div> -->
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, onBeforeUnmount } from 'vue';
  let inst: any;
  let canvasEl: HTMLCanvasElement;

  defineOptions({
    name: 'BaseAppearance'
  })

  onMounted(() => {
    canvasEl = document.querySelector('#canvas')!;
    initCanvas();
    document.addEventListener('wheel', onScroll, false);
    document.addEventListener('mousemove', onMouse, false);
  })

  onBeforeUnmount(() => {
    document.removeEventListener('wheel', onScroll, false);
    document.removeEventListener('mousemove', onMouse, false);
  })

  const onScroll = () => {
    if (!canvasEl.parentElement) return;
    canvasEl.parentElement.style.pointerEvents = 'none';
  }

  const onMouse = () => {
    if (!canvasEl.parentElement) return;
    canvasEl.parentElement.style.pointerEvents = 'auto';
  }

  const initCanvas = () => {
    // @ts-ignore
    createUnityInstance(canvasEl, {
      arguments: [],
      dataUrl: "unity/Build/c1efa323c0e09fb766558d10b6e81d42.data.unityweb",
      frameworkUrl: "unity/Build/844a3c46ce49a25ca7b4c195ffce7d43.framework.js.unityweb",
      codeUrl: "unity/Build/abbb6e575e922a85e35bdc139fbcafd1.wasm.unityweb",
      streamingAssetsUrl: "unity/StreamingAssets",
      companyName: "Chery",
      productName: "OJ",
      productVersion: "1.1.1",
      // matchWebGLToCanvasSize: false, // Uncomment this to separately control WebGL canvas render size and DOM element size.
      // devicePixelRatio: 1, // Uncomment this to override low DPI rendering on high DPI displays.
    }).then((instance: any)=>{
      inst = instance;
    });
  }

  const setColor = (index: number) => {
    //inst.pause();
    console.log('setColor paused', index);
    if (!inst) return;
    const data = { index };
    const messageData = {
      id: 3,
      message: JSON.stringify(data)
    };
    inst.SendMessage("PlatformMessager", "JsonReceiver", JSON.stringify(messageData));
  }

  const setShotScreen = () => {
    if (!inst) return;
    console.log('开启截图setShotScreen paused');
    inst.SendMessage("ShotScreenPlugin", "ScreenShot");
  }

  defineExpose({
    setColor,
    setShotScreen
  })
</script>
<style scoped lang='scss'>
  .unity-page {
    width: 100%;
    height: 100%;
    position: relative;
    &--contain {
      width: 100%;
      height: 100%;
    }
  }
</style>