<template>
  <img :src="isDownloading?ai_loading:ai_downing" alt="下载" @click="handleDownload" 
  :class="{'ai-loading-img': isDownloading }"
                        style="cursor: pointer;width: 14px;height: 14px;">
</template>

<script setup lang="ts">
import { ref, defineProps } from 'vue';
import ai_downing from '@/assets/images/common/ai_downing.svg';
import ai_loading from '@/assets/images/common/ai_loading.png';
// 定义组件属性
const props = defineProps<{
  imageUrl: string;       // 图片的URL
  fileName?: string;      // 下载后的文件名，可选
  fileType?: 'jpg' | 'png'; // 图片类型，可选，默认jpg
}>();

// 状态管理
const isDownloading = ref(false);

/**
 * 处理图片下载逻辑
 */
const handleDownload = async () => {
  if (!props.imageUrl) {
    console.error('图片URL不能为空');
    alert('图片URL不能为空');
    return;
  }

  isDownloading.value = true;
  
  try {
    // 创建图片对象并处理跨域
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    // 等待图片加载完成
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      // 添加时间戳防止缓存问题
      img.src = `${props.imageUrl}?t=${new Date().getTime()}`;
    });
    
    // 创建Canvas绘制图片
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('无法获取Canvas上下文');
    }
    
    ctx.drawImage(img, 0, 0);
    
    // 转换为Blob并创建下载链接
    canvas.toBlob((blob) => {
      if (!blob) {
        throw new Error('无法将图片转换为Blob对象');
      }
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      // 设置文件名，默认使用当前时间戳
      const defaultName = `ai-image-${new Date().getTime()}`;
      a.download = `${props.fileName || defaultName}.${props.fileType || 'jpg'}`;
      
      // 触发下载
      document.body.appendChild(a);
      a.click();
      
      // 清理资源
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        isDownloading.value = false;
      }, 100);
    }, props.fileType === 'png' ? 'image/png' : 'image/jpeg');
    
  } catch (error) {
    console.error('图片下载失败:', error);
    alert(`下载失败: ${error instanceof Error ? error.message : '未知错误'}`);
    isDownloading.value = false;
  }
};
</script>

<style scoped>
/* 旋转动画定义 */
@keyframes spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.ai-loading-img {
    width: 18px;
    height: 18px;
    animation: spin 1s linear infinite;
}

.download-btn {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.download-btn:hover:not(:disabled) {
  background-color: #359e75;
  transform: translateY(-1px);
}

.download-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
  opacity: 0.8;
}
</style>
