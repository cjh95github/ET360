<template>
  <div class="car-mode">
    <video 
      ref="videoRef"
      class="car-mode--video" 
      autoplay
      loop 
      muted 
      playsinline="true"
      x5-playsinline="true" 
      webkit-playsinline="true" 
      x-webkit-airplay="allow"
      x5-video-player-type="h5" 
      x5-video-player-fullscreen="true"
      x5-video-ignore-metadata="true"
    >
      <source :src="videoUrl">
    </video>
  </div>
</template>

<script lang="ts" setup>
  import { watch, onDeactivated, onActivated, ref } from 'vue';
  const props = defineProps<{
    videoUrl: string;
  }>();

  const videoRef = ref<HTMLVideoElement>();

  const handlePlay = () => {
    if (!videoRef.value) return;
    console.log('start video play...')
    // videoRef.value.play();
    videoRef.value.load()
  }

  watch(
    () => props.videoUrl,
    _ => handlePlay(),
    {
      immediate: false
    }
  )

  onDeactivated(() => {
    console.log('video inactive..')
    if (!videoRef.value) return;
    videoRef.value.pause();
  })
  onActivated(() => {
    console.log('video active..')
    if (!videoRef.value) return;
    videoRef.value.play();
  })
</script>
<style scoped lang='scss'>
  .car-mode {
    width: 100%;
    height: 100%;
    background-color: #000;
    &--video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
</style>