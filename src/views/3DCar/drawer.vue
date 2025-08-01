<template>
    <img :src="ai_img" alt="" :class="{ 'ai-image': !isOpen, 'ai-image-right': isOpen }" @click="showAiContent">
    <!-- 侧边栏遮罩层 -->
    <div v-if="isOpen" class="drawer-overlay" @click="isOpen = false" :class="{ 'overlay-visible': isOpen }"></div>

    <div v-if="showThemeStyle" class="drawer-overlay" @click="showThemeStyle = false"
        :class="{ 'overlay-visible': showThemeStyle }"></div>

    <!-- 侧边栏内容 -->
    <div class="drawer" :class="{ 'drawer-open': isOpen }">
        <a-tabs v-model:activeKey="activeKey" style="padding: 0 16px" centered>
            <a-tab-pane key="1" tab="图片生成" style="overflow-y: auto;height: 92vh;" force-render>

                <div style="display: flex; flex-direction: column;justify-content: start;">
                    <!-- 图片集合 -->
                    <div v-if="showImages" class="image-grid">
                        <div v-for="(image, index) in images" :key="index" class="image-item"
                            :style="{ animationDelay: `${index * 0.1}s` }">
                            <div class="image-status" @click="showLoading ? isModalOpen = false : isModalOpen = true">
                                <div class="ai-loading">
                                    <img v-if="showLoading" :src="ai_loading" :alt="image.alt" class="ai-loading-img"
                                        loading="lazy">
                                </div>
                                <img :src="image" :alt="image.alt" class="grid-image" loading="lazy">
                            </div>
                        </div>
                    </div>

                    <!-- 提示词 -->
                    <div style="position: relative;">
                        <div class="ai-titile" style="color:#908F99">提示词<span style="color:#EE1C1C">*</span>
                        </div>

                        <textarea v-model="messageTips" class="ai-tips-input" id="tips" placeholder="请输入提示词" />

                        <div class="ai-tips-btn" @click="giveTips"><img :src="ai_tips_img" loading="lazy"><span
                                style="margin-left: 2px;">生成灵感</span></div>
                    </div>

                    <!-- 主题风格 -->

                    <div class="ai-theme-style">
                        <div class="ai-titile" style="color:#908F99">主题风格</div>
                        <div class="ai-theme-content" @click="showThemeStyle = true">
                            <div style="display: flex; align-items: center;">
                                <img :src="ai_theme_1" loading="lazy"><span class="ai-theme-text">{{ styleDatas[confirmedIndex].name }}</span>
                            </div>
                            <img :src="close" loading="lazy">
                        </div>
                    </div>

                    <!-- 参数设定 -->
                    <div style="position: relative;">
                        <div class="ai-titile" style="color:#908F99">参数设定<span style="color:#EE1C1C">*</span>
                        </div>
                        <div class="ai-ratios">
                            <!-- 下拉框 -->
                            <div class="aspect-selector">
                                <div class="selector-trigger" :class="{ 'active': isOpenRatios }"
                                    @click="isOpenRatios = !isOpenRatios">
                                    <div class="current-ratio">
                                        <div class="ratio-icon">
                                            <div class="ratio-box" :style="{
                                                width: `calc(20px * ${selectedRatio.value})`
                                            }"></div>
                                            <i class="fas fa-crop"></i>
                                        </div>
                                        <span class="ratio-label">{{ selectedRatio.label }}</span>
                                    </div>
                                    <img :src="arrow" class="fas fa-chevron-down dropdown-arrow"
                                        :class="{ 'open': isOpenRatios }" />
                                </div>

                                <div class="dropdown-menu" :class="{ 'open': isOpenRatios }">
                                    <ul class="ratio-options">
                                        <!-- 横屏比例分组 -->
                                        <li class="ratio-section">横屏比例</li>
                                        <li v-for="ratio in landscapeRatios" :key="ratio.value" class="ratio-option"
                                            :class="{ 'selected': selectedRatio.value === ratio.value }"
                                            @click="selectRatio(ratio)">
                                            <div class="ratio-icon">
                                                <div class="ratio-box" :style="{
                                                    width: `calc(20px * ${ratio.value})`
                                                }"></div>
                                            </div>
                                            <span>{{ ratio.label }}</span>
                                        </li>

                                        <!-- 竖屏比例分组 -->
                                        <li class="ratio-section">竖屏比例</li>
                                        <li v-for="ratio in portraitRatios" :key="ratio.value" class="ratio-option"
                                            :class="{ 'selected': selectedRatio.value === ratio.value }"
                                            @click="selectRatio(ratio)">
                                            <div class="ratio-icon">
                                                <div class="ratio-box" :style="{
                                                    width: `calc(20px * ${ratio.value})`
                                                }"></div>
                                            </div>
                                            <span>{{ ratio.label }}</span>
                                        </li>

                                        <!-- 正方形比例 -->
                                        <li class="ratio-section">特殊比例</li>
                                        <li class="ratio-option"
                                            :class="{ 'selected': selectedRatio.value === squareRatio.value }"
                                            @click="selectRatio(squareRatio)">
                                            <div class="ratio-icon">
                                                <div class="ratio-box" :style="{
                                                    width: `calc(20px * ${squareRatio.value})`
                                                }"></div>
                                            </div>
                                            <span>{{ squareRatio.label }}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div
                                style="width: 100%;display: flex;justify-content: space-between;align-items: center;margin-left:16px;">
                                <div class="ai-ratios-num">
                                    {{ Math.round(selectedRatio.value * 768) }}
                                </div>
                                <img :src="ai_ratios" loading="lazy" @click="isOpenRatios = !isOpenRatios">
                                <div class="ai-ratios-num">
                                    {{ Math.round(selectedRatio.value * 576) }}
                                </div>
                            </div>
                        </div>
                    </div>


                    <!-- 生成张数 -->
                    <div style="margin-top: 17px;bottom: 16px;">
                        <div
                            style="display: flex;flex-direction: row;justify-content: space-between;width: 100%;align-items: center;">
                            <div style="display: flex;flex-direction: row;flex: 1;">
                                <div style="display: flex;flex-direction: row;">
                                    <div class="ai-titile" style="margin-top: 4px;display: flex;flex-direction: row;">
                                        生成张数</div>
                                    <img :src="ai_img_num"
                                        style="margin-bottom: 4px; margin-left: 5px;margin-right: 12px;width: 14px;">
                                </div>
                                <div :style="{ position: 'relative', width: `calc(52px * 4)` }">
                                    <div class="ai-slider-nodes" style="margin-top: 11px;">
                                        <div :class="{ 'ai-nodes-active': inputValue1 > 0, 'ai-nodes': inputValue1 <= 0 }"
                                            style="margin-left: 3px;"></div>
                                        <div
                                            :class="{ 'ai-nodes-active': inputValue1 > 1, 'ai-nodes': inputValue1 <= 1 }">
                                        </div>
                                        <div
                                            :class="{ 'ai-nodes-active': inputValue1 > 2, 'ai-nodes': inputValue1 <= 2 }">
                                        </div>
                                        <div :class="{ 'ai-nodes-active': inputValue1 > 3, 'ai-nodes': inputValue1 <= 3 }"
                                            style="margin-right: 3px;"></div>
                                    </div>
                                    <a-slider v-model:value="inputValue1" :min="1" :max="4" style="bottom: 2px;" />
                                </div>
                            </div>
                            <div class="ai-text"
                                style="margin-bottom: 4px; margin-left: 18px;display: flex;justify-content: end;align-items: center;">
                                {{ inputValue1 }}

                                <!-- 下拉框 -->
                                <div v-if="false" class="aspect-selector-time" style="margin-left: 32px;">
                                    <div class="selector-trigger-time" :class="{ 'active': isOpenTime }"
                                        @click="isOpenTime = !isOpenTime">
                                        <div class="current-ratio">
                                            <span class="ratio-label">{{ selectedTime }}</span>
                                        </div>
                                        <img :src="arrow" class="fas fa-chevron-down dropdown-arrow"
                                            :class="{ 'open': isOpenTime }" />
                                    </div>

                                    <div class="dropdown-menu-time" :class="{ 'open': isOpenTime }">
                                        <ul class="ratio-options">
                                            <li v-for="time in selectTimes" :key="time" class="ratio-option"
                                                :class="{ 'selected': selectedTime === time }"
                                                @click="selectTimeFun(time)">
                                                <span style="color: #000;">{{ time }}</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    <!-- <img :src="testUrl" loading="lazy" /> -->

                    <!-- 确认按钮 -->
                    <div
                        style="background-color:#0B0B0D;position: absolute;width: 100%;bottom: 16px;display: flex;flex-direction: column;justify-content: end;padding-top: 16px;">
                        <button class="generate-btn"
                            :class="{ 'generate-btn': isInputValid, 'generate-btn-disable': !isInputValid }"
                            @click="createAi()">{{
                                showImages ? "再次生成" : "生成图片" }}</button>
                        <button v-if="showImages" class="return-btn" @click="isOpen = false">返回</button>
                    </div>


                </div>



            </a-tab-pane>

            <a-tab-pane key="2" tab="视频生成" style="overflow-y: auto;height: 92vh;" force-render>
                <div style="display: flex; flex-direction: column;justify-content: start;">
                    <!-- 图片集合 -->
                    <div v-if="showImages" class="image-grid">
                        <div v-for="(image, index) in images" :key="index" class="image-item"
                            :style="{ animationDelay: `${index * 0.1}s` }">
                            <div class="image-status" @click="isModalOpen = true">
                                <div class="ai-loading">
                                    <img :src="ai_loading" :alt="image.alt" class="ai-loading-img" loading="lazy">
                                </div>
                                <img :src="image" :alt="image.alt" class="grid-image" loading="lazy">
                            </div>
                        </div>
                    </div>

                    <!-- 提示词 -->
                    <div style="position: relative;">
                        <div class="ai-titile" style="color:#908F99">提示词<span style="color:#EE1C1C">*</span>
                        </div>

                        <textarea class="ai-tips-input" id="tips" placeholder="请输入提示词" />

                        <div class="ai-tips-btn" @click="giveTips"><img :src="ai_tips_img" loading="lazy"><span
                                style="margin-left: 2px;">生成灵感</span></div>
                    </div>

                    <!-- 主题风格 -->

                    <div>
                        <div class="ai-titile" style="color:#908F99">主题风格</div>
                        <div class="ai-theme-content">
                            <div style="display: flex; align-items: center;">
                                <img :src="ai_theme_1" loading="lazy"><span class="ai-theme-text">{{ styleDatas[confirmedIndex].name }}</span>
                            </div>
                            <img :src="close" loading="lazy">
                        </div>
                    </div>

                    <!-- 参数设定 -->
                    <div style="position: relative;">
                        <div class="ai-titile" style="color:#908F99">参数设定<span style="color:#EE1C1C">*</span>
                        </div>
                        <div class="ai-ratios">
                            <!-- 下拉框 -->
                            <div class="aspect-selector">
                                <div class="selector-trigger" :class="{ 'active': isOpenRatios }"
                                    @click="isOpenRatios = !isOpenRatios">
                                    <div class="current-ratio">
                                        <div class="ratio-icon">
                                            <div class="ratio-box" :style="{
                                                width: `calc(20px * ${selectedRatio.value})`
                                            }"></div>
                                            <i class="fas fa-crop"></i>
                                        </div>
                                        <span class="ratio-label">{{ selectedRatio.label }}</span>
                                    </div>
                                    <img :src="arrow" class="fas fa-chevron-down dropdown-arrow"
                                        :class="{ 'open': isOpenRatios }" />
                                </div>

                                <div class="dropdown-menu" :class="{ 'open': isOpenRatios }">
                                    <ul class="ratio-options">
                                        <!-- 横屏比例分组 -->
                                        <li class="ratio-section">横屏比例</li>
                                        <li v-for="ratio in landscapeRatios" :key="ratio.value" class="ratio-option"
                                            :class="{ 'selected': selectedRatio.value === ratio.value }"
                                            @click="selectRatio(ratio)">
                                            <div class="ratio-icon">
                                                <div class="ratio-box" :style="{
                                                    width: `calc(20px * ${ratio.value})`
                                                }"></div>
                                            </div>
                                            <span>{{ ratio.label }}</span>
                                        </li>

                                        <!-- 竖屏比例分组 -->
                                        <li class="ratio-section">竖屏比例</li>
                                        <li v-for="ratio in portraitRatios" :key="ratio.value" class="ratio-option"
                                            :class="{ 'selected': selectedRatio.value === ratio.value }"
                                            @click="selectRatio(ratio)">
                                            <div class="ratio-icon">
                                                <div class="ratio-box" :style="{
                                                    width: `calc(20px * ${ratio.value})`
                                                }"></div>
                                            </div>
                                            <span>{{ ratio.label }}</span>
                                        </li>

                                        <!-- 正方形比例 -->
                                        <li class="ratio-section">特殊比例</li>
                                        <li class="ratio-option"
                                            :class="{ 'selected': selectedRatio.value === squareRatio.value }"
                                            @click="selectRatio(squareRatio)">
                                            <div class="ratio-icon">
                                                <div class="ratio-box" :style="{
                                                    width: `calc(20px * ${squareRatio.value})`
                                                }"></div>
                                            </div>
                                            <span>{{ squareRatio.label }}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div
                                style="width: 100%;display: flex;justify-content: space-between;align-items: center;margin-left:16px;">
                                <div class="ai-ratios-num">
                                    {{ Math.round(selectedRatio.value * 768) }}
                                </div>
                                <img :src="ai_ratios" loading="lazy" @click="isOpenRatios = !isOpenRatios">
                                <div class="ai-ratios-num">
                                    {{ Math.round(selectedRatio.value * 576) }}
                                </div>
                            </div>
                        </div>
                    </div>


                    <!-- 生成张数 -->
                    <div style="margin-top: 17px;bottom: 16px;">
                        <div
                            style="display: flex;flex-direction: row;justify-content: space-between;width: 100%;align-items: center;">
                            <div style="display: flex;flex-direction: row;flex: 1;">
                                <div style="display: flex;flex-direction: row;">
                                    <div class="ai-titile" style="margin-top: 4px;display: flex;flex-direction: row;">
                                        生成条数</div>
                                    <img :src="ai_img_num"
                                        style="margin-bottom: 4px; margin-left: 5px;margin-right: 12px;width: 14px;">
                                </div>
                                <div :style="{ position: 'relative', width: `calc(34px * 3)` }">
                                    <div class="ai-slider-nodes" style="margin-top: 11px;">
                                        <div :class="{ 'ai-nodes-active': inputValue1 > 0, 'ai-nodes': inputValue1 <= 0 }"
                                            style="margin-left: 3px;"></div>
                                        <div
                                            :class="{ 'ai-nodes-active': inputValue1 > 1, 'ai-nodes': inputValue1 <= 1 }">
                                        </div>

                                        <div :class="{ 'ai-nodes-active': inputValue1 > 3, 'ai-nodes': inputValue1 <= 2 }"
                                            style="margin-right: 3px;"></div>
                                    </div>
                                    <a-slider v-model:value="inputValue1" :min="1" :max="3" style="bottom: 2px;" />
                                </div>
                            </div>
                            <div class="ai-text"
                                style="margin-bottom: 4px; margin-left: 18px;display: flex;justify-content: end;align-items: center;">
                                {{ inputValue1 }}

                                <!-- 下拉框 -->
                                <div v-if="true" class="aspect-selector-time" style="margin-left: 32px;">
                                    <div class="selector-trigger-time" :class="{ 'active': isOpenTime }"
                                        @click="isOpenTime = !isOpenTime">
                                        <div class="current-ratio">
                                            <span class="ratio-label">{{ selectedTime }}</span>
                                        </div>
                                        <img :src="arrow" class="fas fa-chevron-down dropdown-arrow"
                                            :class="{ 'open': isOpenTime }" />
                                    </div>

                                    <div class="dropdown-menu-time" :class="{ 'open': isOpenTime }">
                                        <ul class="ratio-options">
                                            <li v-for="time in selectTimes" :key="time" class="ratio-option"
                                                :class="{ 'selected': selectedTime === time }"
                                                @click="selectTimeFun(time)">
                                                <span style="color: #000;">{{ time }}</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>


                    <!-- 确认按钮 -->
                    <div
                        style="background-color:#0B0B0D;position: absolute;width: 100%;bottom: 16px;display: flex;flex-direction: column;justify-content: end;padding-left: 16px;padding-right: 16px;padding-top: 16px;">
                        <button class="generate-btn" @click="createAi()">再次生成</button>
                        <button class="return-btn" @click="isOpen = false">返回</button>
                    </div>
                </div>
            </a-tab-pane>

        </a-tabs>

        <!-- 确认按钮 -->
        <!-- <div
            style="position: absolute;width: 100%;bottom: 16px;display: flex;flex-direction: column;justify-content: end;padding-left: 16px;padding-right: 16px;">
            <button class="generate-btn" @click="createAi()">再次生成</button>
            <button class="return-btn" @click="isOpen = false">返回</button>
        </div> -->
    </div>

    <div v-if="isModalOpen" class="modal-content" :class="{ 'modal-content-active': isModalOpen }">
        <div class="modal-header">
            <div class="modal-header-title">AI生成结果</div>
            <div style="display: flex; flex-direction: row; align-items: center;">
                <div class="modal-header-icon">
                    <!-- 使用下载按钮组件 -->
                    <ImageDownloadButton :imageUrl="currentImage" fileName="" fileType="png" />
                </div>

                <div class="modal-header-icon" style="margin-left: 16px;">
                    <img :src="close" alt="关闭" @click="isModalOpen = false"
                        style="cursor: pointer;width: 20px;height: 20px;fill:white">
                </div>
            </div>
        </div>

        <!-- 轮播图片区域 -->
        <div class="carousel-container">
            <div class="carousel-wrapper" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
                <div class="carousel-slide" v-for="(slide, index) in images" :key="index">
                    <img :src="slide" :alt="slide.alt" class="carousel-image">
                </div>
            </div>

            <!-- 轮播控制按钮 -->
            <button @click="prevSlide" class="carousel-control prev-control">
                <img :src="ai_left" alt="Previous" class="icon-prev">
            </button>
            <button @click="nextSlide" class="carousel-control next-control">
                <img :src="ai_left" alt="Previous" class="icon-prev" style="transform: rotate(180deg);">
            </button>
        </div>

    </div>

    <div v-if="showThemeStyle" class="drawer" :class="{ 'drawer-open': showThemeStyle }">
        <div class="drawer-header">
            <img :src="arrow_white" alt="关闭" @click="showThemeStyle = false" class="drawer-close-icon">
            <div class="drawer-title">主题风格</div>
        </div>

        <div class="drawer-content">
            <div :class="['theme-style-item', index === confirmedIndex ? 'confirmed' : index === hoverIndex ? 'hovered' : '']"
                @mouseenter="handleMouseenter(index)" @mouseleave="handleMouseleave(index)" @click="handleThemeClick(index)"
                v-for="(style, index) in styleDatas" :key="index">
                <img :src="style.img" alt="" class="theme-style-image">
                <div class="drawer-item-title">{{ style.name }}</div>
            </div>
        </div>

    </div>

</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeMount, computed } from "vue";
import ai_img from '@/assets/images/common/ai_img.svg';
import ai_tips_img from '@/assets/images/common/ai_tips_img.svg';
import close from '@/assets/images/common/close_white.svg';
import ai_theme_1 from '@/assets/images/common/ai_theme_1.svg';
import arrow from '@/assets/images/common/arrow.svg';
import ai_ratios from '@/assets/images/common/ai_ratios.svg';
import ai_img_num from '@/assets/images/common/ai_img_num.svg';
import arrow_white from '@/assets/images/common/arrow_white.svg';
import ai_theme_img_1 from '@/assets/images/common/ai_theme_img_1.svg';
import ai_left from '@/assets/images/common/ai_left.svg';
import ai_loading from '@/assets/images/common/ai_loading.png';
import pre_ai_img from '@/assets/images/common/pre_ai_img.png';
import { data } from './testData.js';
import api from '@/api/index.ts'
import axios from 'axios';
import byteToFile from '../../utils/base64ToFile.js'
import ImageDownloadButton from './ImageDownloadButton.vue';
//import BaseAppearance from '../../components/J8Model/BaseAppearance.vue';


const inputValue1 = ref(1);
const isOpen = ref(false);
const activeKey = ref('1');
const isModalOpen = ref(false);
const currentIndex = ref(0);
const showImages = ref(false);
const showLoading = ref(true)
const showThemeStyle = ref(false);
const taskId = ref(null);
const pollInterval = ref(null);
const messageTips = ref('');
const imageByteData = ref(null);
const testUrl = ref('https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/fuseEditor/avatar.png')
const currentImage = ref('');
const canvas = ref<HTMLCanvasElement | null>(null);
const emit = defineEmits(['callBMethod']);
//const BaseModelRef = ref<InstanceType<typeof BaseAppearance>>();
//const HOST_URL = import.meta.env.VITE_HOST_URL
const HOST_URL = 'https://sit-fuse.mychery.com';
const images = [
    // '/src/assets/images/common/pre_ai_img.png',
    // '/src/assets/images/common/pre_ai_img.png',
    // '/src/assets/images/common/pre_ai_img.png',
];
const imageUrl = ref('')// 上传图片URL

// 状态定义，使用ref并指定类型
const confirmedIndex = ref<number>(0); // 已确认的选中项索引，默认第一条
const hoverIndex = ref<number>(-1);    // 鼠标悬停项索引
const tempSelectedIndex = ref<number>(0); // 临时选中项索引（未确认）
const styleDatas = [
    { img: ai_theme_img_1, name: '电影胶片' },
    { img: ai_theme_img_1, name: '复古风格' },
    { img: ai_theme_img_1, name: '未来科技' },
    { img: ai_theme_img_1, name: '自然风光' },
];

const ai_test_images = [
    '/src/assets/images/common/pre_ai_img.png',
    '/src/assets/images/common/ai_text_img.png',
    '/src/assets/images/common/ai_text_img.png',
    '/src/assets/images/common/pre_ai_img.png',
    '/src/assets/images/common/ai_text_img.png',
];

const selectTimes = ['5s', '10s', '15s',]
// 横屏比例 (宽度 > 高度)
const landscapeRatios = [
    { label: '4:3', value: 1.333 },
    { label: '3:2', value: 1.5 },
];

// 竖屏比例 (高度 > 宽度)
const portraitRatios = [
    { label: '3:4', value: 0.75 },
    { label: '9:16', value: 0.5625 },
    { label: '1:2', value: 0.5 },
];

// 正方形比例
const squareRatio = { label: '1:1', value: 1 };

// 合并所有比例用于初始选择
const allRatios = [squareRatio, ...landscapeRatios, ...portraitRatios];

// 状态管理
const isOpenRatios = ref(false);
const isOpenTime = ref(false);
const selectedRatio = ref(squareRatio);
const selectedTime = ref('5s');

const handleMouseenter = (index: number) => {
    hoverIndex.value = index;
    confirmedIndex.value = index; // 更新当前索引
};
const handleMouseleave = (index: number) => {
    hoverIndex.value = -1;
    if (tempSelectedIndex.value !== -1) {
        confirmedIndex.value = tempSelectedIndex.value; // 如果有临时选中项，更新已确认索引
    }
};
const handleThemeClick = (index: number) => {
    if (hoverIndex.value === index) {
        // 如果鼠标悬停在当前项上，确认选择
        confirmedIndex.value = index;
         // 如果点击的是其他项，设置为临时选中状态
        tempSelectedIndex.value = index;
    }
};

const showAiContent = () => {
    isOpen.value = !isOpen.value;
    // if (isOpen.value) {
    //     console.log("打开AI侧边栏");
    // }
}

// 计算属性判断输入是否有效
const isInputValid = computed<boolean>(() => {
    // 去除前后空格后判断是否为空
    return messageTips.value.trim() !== '';
});

// 接收从Unity发送的图片并显示
window.receiveRenderImage = function (byteView, width, height) {
    // console.log("接收到Unity发送的图片数据");
}

const nextSlide = () => {
    currentIndex.value = (currentIndex.value + 1) % images.length;
    currentImage.value = images[currentIndex.value];
};

const prevSlide = () => {
    currentIndex.value = (currentIndex.value + 1) % images.length;
    currentImage.value = images[currentIndex.value];
};



// 选择比例的方法
const selectRatio = (ratio) => {
    selectedRatio.value = ratio;
    isOpenRatios.value = false;
};
const createAi = () => {
    // 这里可以添加生成AI图片的逻辑
    console.log('生成AI图片');
    if (!messageTips.value || messageTips.value.trim() === '') {
        // 处理错误
        alert('输入提示词');
        return;
    }

    showImages.value = false;
    images.length = 0;
    for (let index = 0; index < inputValue1.value; index++) {
        images.push(pre_ai_img)
    }
    console.log('图片数量' + images.length)
    showImages.value = true;
    showLoading.value = true;
    //createAiImage();
    emit('callBMethod')// 调用父组件的方法去 调用Unity的函数 截图
};


function createAiImage() {

    // let imageUrl = "https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/fuseEditor/editor_1753149905141.png";

    const savePath = 'fuseEditor'; // 示例文件路径

    // 调用上传函数
    uploadImageWithPath(imageByteData.value, savePath, `up-image-${new Date().getTime()}`+'.png')
        .then(async data => {
            console.log('上传图片成功:', data);
            imageUrl.value = data.data.url; // 假设data.data.url是上传后返回的图片URL
            const formData = new FormData();
            formData.append('text', messageTips.value+"," + styleDatas[confirmedIndex.value].name+"主题"); // 添加提示词
            formData.append('imgUrl', data.data.url); // 假设data.files是上传后返回的文件数组
            //formData.append('isDeletelmg', savePath); // 添加文件路径参数
            const response = await axios.post(HOST_URL + '/api/carPromptToImage', formData);
            console.log('上传描述响应:', response);
            if (response.data && response.data.data.generateUuid) {
                taskId.value = response.data.data.generateUuid; // 保存任务ID
                console.log('开始轮询generateUuid:', +taskId.value);
                startPolling(); // 开始轮询获取进度
            } else {
                alert('生成失败，请稍后再试');
            }
        })
        .catch(err => {
            // 处理错误
            alert('上传失败: ' + err.message);
        });
}

// 开始轮询获取进度
function startPolling() {
    // 立即执行一次，然后定期执行
    checkProgress();

    // 设置轮询间隔（3秒一次）
    pollInterval.value = setInterval(() => {
        checkProgress();
    }, 4000);
}

// 检查图片生成进度
async function checkProgress() {
    if (!taskId.value) return;

    try {
        // 调用第二个接口：获取任务进度
        const response = await axios.post(HOST_URL + '/api/queryStatus', {
            generateUuid: taskId.value,
            isDeletelmg: true,
            imgUrl: imageUrl.value// 添加文件路径参数
        });
        const data = response.data.data;

        // 如果完成且成功，获取图片
        if (data.percentCompleted >= 1 && data.images.length > 0) {
            stopPolling();
            console.log('生成AI图片');
            showImages.value = false;
            images.length = 0;
            for (let index = 0; index < inputValue1.value; index++) {
                console.log("ai 图片链接:" + data.images[0].imageUrl)
                images.push(data.images[0].imageUrl)
                currentImage.value = data.images[0].imageUrl;
            }
            console.log('图片数量' + images.length)
            showImages.value = true;
            showLoading.value = false;
        }
    } catch (error) {
        stopPolling();
        console.log("生成报错:" + error)
        //resetProcessingState();
    }
}

// 停止轮询
function stopPolling() {
    if (pollInterval.value) {
        clearInterval(pollInterval.value);
        pollInterval.value = null;
    }
}


/**
 * 上传 Base64 图片（转为二进制），包含files和filePath参数
 * @param {string} base64String - Base64图片字符串
 * @param {string} filePath - 文件路径参数（如"images/user-avatar/"）
 * @param {string} filename - 文件名（可选）
 */
async function uploadImageWithPath(byteView, filePath, filename = 'image.png') {
    try {
        const file = await canvasToFile(canvas.value, filename, 'image/png', 0.92);
        // 创建FormData对象
        const formData = new FormData();
        // 添加文件参数，注意这里的参数名要和后端接口要求的一致
        formData.append('files', file);
        formData.append('filePath', filePath);
        // 3. 发送上传请求
        const response = await axios.post(HOST_URL + '/api/uploadImg', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'  // 重要：设置正确的内容类型
            }
        });
        // console.log('上传响应:', response);

        if (!response || response.status !== 200) {
            throw new Error(`上传失败: ${response.statusText}`);
        }

        const result = await response.data;
        // console.log('上传成功:', result);
        return result;

    } catch (error) {
        console.error('上传出错:', error);
        throw error;
    }
}



// 选择比例的方法
const selectTimeFun = (time) => {
    selectedTime.value = time;
    isOpenTime.value = false;
};

// 点击外部关闭下拉框
const handleClickOutside = (event) => {
    const selector = document.querySelector('.aspect-selector');
    if (selector && !selector.contains(event.target)) {
        isOpenRatios.value = false;
    }
};

// 将Canvas转换为File对象
function canvasToFile(canvas, filename = 'canvas-image.png', type = 'image/png', quality = 0.92) {
    return new Promise((resolve, reject) => {
        // 将Canvas转换为Blob
        canvas.toBlob((blob) => {
            if (!blob) {
                reject(new Error('无法创建Blob对象'));
                return;
            }

            // 从Blob创建File对象
            const file = new File([blob], filename, {
                type: type,
                lastModified: Date.now()
            });

            resolve(file);
        }, type, quality);
    });
}




onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    window.receiveRenderImage = function (byteView, width, height) {
        console.log("接收到Unity发送的图片数据");
        imageByteData.value = byteView;
        canvas.value = document.createElement('canvas');
        canvas.value.width = width;
        canvas.value.height = height;
        const ctx = canvas.value.getContext('2d');

        if (ctx) {
            ctx.putImageData(new ImageData(new Uint8ClampedArray(byteView), width, height), 0, 0);
            // 接受到Unity的图片数据后，调用创建AI图片函数
            createAiImage();
            //testUrl.value = canvas.value.toDataURL('image/png');
            // 这里可以处理接收到的图片数据
        }
    }
});



onBeforeMount(() => {
    document.documentElement.style.fontSize = 'unset';
})
</script>

<style scoped lang="scss">
.flex {
    display: flex;
}

.items-end {
    align-items: flex-end;
}

.theme-style-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 8px;
    padding: 12px;
    gap: 10px;
    background: #272727;
    cursor: pointer;
    transition: background-color 0.3s ease;
    border: 1px solid #272727;
}

.theme-style-item:active {
    /* 缩放效果 - 模拟按下 */
    transform: scale(0.97);

    /* 阴影变化 - 模拟物体下沉 */
    box-shadow: 0 2px 0 #2980b9, 0 2px 5px rgba(0, 0, 0, 0.1);

    /* 位置微调 - 增强按压感 */
    transform: translateY(2px);
}

.theme-style-item:hover {
    border: 1px solid #7569FF;
    /* 蓝色边框 */
    //box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.theme-style-item.confirmed {
    border: 1px solid #7569FF;
    ;
    /* 蓝色边框 */
    // box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* 临时选中状态 - 交互效果 */
.theme-style-item:not(.confirmed) {
    &:hover {
        //transform: translateY(-2px);
        //box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
}


/* “再次生成”按钮样式 */
.generate-btn {
    width: 100%;
    /* 可根据实际需求调整宽度 */
    height: 40px;
    /* 可根据实际需求调整高度 */
    background-color: #7b68ee;
    /* 紫色，接近示例颜色，可自行微调 */
    color: #fff;
    /* 文字颜色白色 */
    font-size: 20px;
    /* 文字大小，可调整 */
    border-radius: 8px;
    /* 圆角，让按钮更圆润 */
    font-family: MiSans;
    font-size: 16px;
    font-weight: 330;
    line-height: 24px;
    text-transform: capitalize;
    letter-spacing: 0em;
    border: none;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
    cursor: pointer
}

.generate-btn-disable {
    background-color: #232326;
    /* 灰色背景，表示不可点击 */
    color: rgba(255, 255, 255, 0.4);
    cursor: not-allowed;
}

.generate-btn:hover {
    border-color: #3498db;
}

.generate-btn:active {
    transform: scale(0.95) translateZ(0);
    box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
}

.generate-btn:hover {
    filter: brightness(0.95);
}

.generate-btn-primary {
    background-color: #3b82f6;
    color: white;
}

.generate-btn-secondary {
    background-color: #10b981;
    color: white;
}

.generate-btn-accent {
    background-color: #8b5cf6;
    color: white;
}

/* “返回”按钮样式 */
.return-btn {
    width: 100%;
    /* 与上方按钮宽度保持一致，可按需改 */
    height: 40px;
    background-color: #0B0B0D;
    /* 黑色背景 */
    border-radius: 8px;
    margin-top: 20px;
    /* 与上方按钮拉开间距，可调整 */
    font-family: MiSans;
    font-size: 16px;
    font-weight: 330;
    line-height: 24px;
    text-transform: capitalize;
    letter-spacing: 0em;
    border: 1px solid #35353B;
    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
    cursor: pointer
}

.return-btn:active {
    transform: scale(0.95) translateZ(0);
    box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
}

.return-btn:hover {
    filter: brightness(0.95);
}

.greturn-btn-primary {
    background-color: #3b82f6;
    color: white;
}

.return-btn-secondary {
    background-color: #10b981;
    color: white;
}

.return-btn-accent {
    background-color: #8b5cf6;
    color: white;
}


.icon-prev::before {
    content: "<";
}

.icon-next::before {
    content: ">";
}

/* 轮播容器 */
.carousel-container {
    position: relative;
    height: 60vh;
    overflow: hidden;
}

/* 轮播包装器 */
.carousel-wrapper {
    display: flex;
    height: 100%;
    transition: transform 0.5s ease-in-out;
}

/* 轮播幻灯片 */
.carousel-slide {
    min-width: 100%;
    height: 100%;
}

.carousel-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* 轮播控制按钮 */
.carousel-control {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(0, 0, 0, 0.3);
    color: white;
    border: none;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 18px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
}

.carousel-control:hover {
    background-color: rgba(0, 0, 0, 0.5);
}

.prev-control {
    left: 16px;
}

.next-control {
    right: 16px;
}

/* 弹窗内容 */
.modal-content {
    position: fixed;
    top: 50%;
    right: 100px;
    transform: translate(50%, 50%);
    background-color: #2D3037;
    border-radius: 8px;
    width: 800px;
    height: 592px;
    max-width: 1000px;
    max-height: 90vh;
    overflow: hidden;
    z-index: 1010;
    opacity: 0;
    padding: 16px;
    pointer-events: none;
    transition: all 0.3s ease;
    border: 1px solid #2D3037;
    display: flex;
    flex-direction: column;
}

.modal-header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 16px;
}

.modal-header-title {
    font-family: MiSans;
    font-size: 16px;
    font-weight: 520;
    line-height: 20px;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.modal-header-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    ;
    width: 32px;
    height: 32px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 6px;
}

.modal-content-active {
    opacity: 1;
    pointer-events: auto;
    transform: translate(-50%, -50%) scale(1);
}


.ai-slider-nodes {
    width: 100%;
    position: absolute;
    z-index: 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    font-family: MiSans;
    font-size: 16px;
    font-weight: 330;
    line-height: 24px;
    text-transform: capitalize;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.ai-nodes {
    border-radius: 2px;
    width: 4px;
    height: 8px;
    background-color: #272727;
}

.ai-nodes-active {
    border-radius: 2px;
    width: 4px;
    height: 8px;
    background-color: #7569FF;
}

.ai-text {
    font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 20px;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.ai-ratios-num {
    background-color: #272727;
    border: 1px solid #35353B;
    border-radius: 6px;
    align-items: center;
    width: 76px;
    height: 40px;
    display: flex;
    justify-content: start;
    padding: 0px 12px;
    font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 20px;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.ai-ratios {
    margin-top: 12px;
    display: flex;
    flex-direction: row;
    justify-content: start;
}

.aspect-selector {
    position: relative;
    width: 280px;
    width: 128px;
    height: 36px;
    border-radius: 6px;
    opacity: 1;
}

.aspect-selector-time {
    position: relative;
    width: 76px;
    height: 36px;
    border-radius: 6px;
    opacity: 1;
}

.selector-trigger {
    height: 40px;
    width: 128px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0px 12px;
    background-color: #272727;
    border: 1px solid #35353B;
    border-radius: 6px;
    cursor: pointer;
    box-sizing: border-box;
    transition: all 0.2s ease;
}

.selector-trigger-time {
    height: 36px;
    width: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0px 12px;
    background-color: #272727;
    border: 1px solid #35353B;
    border-radius: 6px;
    cursor: pointer;
    box-sizing: border-box;
    transition: all 0.2s ease;
}

.selector-trigger-time:hover {
    border-color: #3498db;
}

.selector-trigger:hover {
    border-color: #3498db;
}

.selector-trigger-time.active {
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.selector-trigger.active {
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.current-ratio {
    display: flex;
    align-items: center;
    gap: 12px;
}

.ratio-icon {
    position: relative;
    height: 24px;
    display: flex;
    align-items: center;
}

.ratio-box {
    border: 1.5px solid #C1C0CC;
    background-color: transparent;
    border-radius: 2px;
    height: 100%;
}

.ratio-icon i {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 10px;
    color: #666;
    pointer-events: none;
}

.ratio-label {
    font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 20px;
    letter-spacing: 0em;
    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.dropdown-arrow {
    color: #777;
    transition: transform 0.2s ease;
}

.dropdown-arrow.open {
    transform: rotate(180deg);
}

.dropdown-menu {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin-top: 5px;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    z-index: 10;
    height: 220px;
    overflow-y: auto;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
}

.dropdown-menu-time {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin-top: 5px;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    z-index: 10;
    height: 220px;
    overflow-y: auto;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
}

.dropdown-menu-time.open {
    opacity: 1;
    pointer-events: auto;
    height: auto;

}

.dropdown-menu.open {
    opacity: 1;
    pointer-events: auto;
}

.ratio-options {
    list-style: none;
    padding: 0;
    margin: 0;
}

.ratio-option {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 15px;
    cursor: pointer;
    transition: background-color 0.15s ease;
    height: 44px;
    box-sizing: border-box;
}

.ratio-option:hover {
    background-color: #f5f9ff;
}

.ratio-option.selected {
    background-color: #ebf5ff;
    border-left: 3px solid #3498db;
}

.ratio-option .ratio-icon {
    height: 20px;
}

.ratio-section {
    padding: 5px 15px;
    font-size: 12px;
    color: #999;
    background-color: #f9f9f9;
    border-bottom: 1px solid #eee;
}

.demo-info {
    margin-top: 30px;
    font-size: 14px;
    color: #666;
    line-height: 1.6;
}

.selected-info {
    margin-top: 20px;
    padding: 15px;
    background-color: #f8f9fa;
    border-radius: 6px;
    font-size: 14px;
}

.car-page {
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.9);
    overflow: hidden;
}

.ai-theme-text {
    font-family: MiSans;
    font-size: 12px;
    color: #FFFFFF;
    margin-left: 12px;
}

.ai-textarea {
    position: absolute;
    top: 12px;
    width: 92%;
}

/* 去除textarea焦点时的边框和高亮 */
textarea:focus {
    outline: none;
    /* 去除默认的高亮轮廓 */
    border: 1px solid #0066cc;
    /* 可选：如果需要完全去除边框 */
    /* 如果你希望有自定义的焦点样式，可以在这里添加 */
    /* 例如：border: 1px solid #ccc; */
}

.ai-tips-btn {
    position: absolute;
    left: 12px;
    bottom: 10px;
    width: 82px;
    height: 28px;
    border-radius: 6px;
    box-sizing: border-box;
    border: 1px solid #35353B;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #272727;
    color: #272727;
    font-family: MiSans;
    font-size: 12px;
    color: #FFFFFF;
    justify-items: center;
    cursor: pointer
}

.ai-tips-btn:hover {
    border-color: #0066cc;
}

.ai-theme-content {
    width: 100%;
    height: 72px;
    border-radius: 8px;
    box-sizing: border-box;
    border: 1px solid #35353B;
    display: flex;
    align-items: center;
    padding: 10px 12px;
    background: #272727;
    margin-top: 12px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 0 12px;
    cursor: pointer
}

.ai-theme-content:hover {
    border-color: #0066cc;
}

.ai-tips-input {
    width: 100%;
    height: 129px;
    border-radius: 8px;
    box-sizing: border-box;
    border: 1px solid #35353B;
    display: flex;
    align-items: center;
    padding: 10px 12px;
    background: #272727;
    margin-top: 12px;
    position: relative;
    font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 22px;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.ai-titile {
    font-family: MiSans;
    font-size: 14px;
    font-weight: 520;
    line-height: 22px;
    letter-spacing: 0em;
    text-align: left;
    color: #908F99;
    margin-top: 8px;
}

.image-status {
    position: relative;
    align-items: center;
}

/* 2×3 网格布局 */
.image-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    /* 3列 */
    //grid-template-rows: repeat(3, 1fr);    /* 2行 */
    gap: 16px;
    /* 图片间距 */
    width: 100%;
}

.drawer-content {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    /* 3列 */
    //grid-template-rows: repeat(3, 1fr);    /* 2行 */
    gap: 16px;
    /* 图片间距 */
    width: 100%;
    padding: 16px;
}

image-item {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    aspect-ratio: 4/3;
    /* 保持一致的图片比例 */
    opacity: 0;
    transform: translateY(10px);
    animation: fadeIn 0.5s ease forwards;
}

/* 空项目样式，保持网格结构 */
.empty-item {
    background-color: #f5f5f5;
    border: 1px dashed #ddd;
}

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

.ai-loading {
    width: 18px;
    height: 18px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.grid-image {
    width: 156px;
    height: 156px;
    object-fit: cover;
    border-radius: 12px;
    /* 保持图片比例并填充容器 */
    transition: transform 0.3s ease;
}

.image-list {
    display: flex;
}

.ai-image {
    position: fixed;
    top: 70px;
    right: 44px;
    width: 44px;
    height: 44px;
    cursor: pointer;
    z-index: 1000;
}

.ai-image-right {
    position: fixed;
    top: 70px;
    right: 384px;
    width: 44px;
    height: 44px;
    cursor: pointer;
    z-index: 1000;
}

.header-back {
    width: 18px;
    height: 18px;
    cursor: pointer;
}

/* 侧边栏样式 */
.drawer {
    position: fixed;
    top: 0;
    right: 0;
    width: 360px;
    height: 100vh;
    background-color: #0B0B0D;
    box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    justify-items: start;
}

.drawer-open {
    transform: translateX(0);
}

.drawer-header {
    display: flex;
    justify-content: start;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #35353B;
}

.drawer-title {
    margin-left: 12px;
    font-family: MiSans;
    font-size: 16px;
    font-weight: 380;
    line-height: 24px;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;

}

.drawer-item-title {
    font-family: MiSans;
    font-size: 14px;
    font-weight: 330;
    line-height: 22px;
    letter-spacing: 0em;

    font-variation-settings: "opsz" auto;
    font-feature-settings: "kern" on;
    color: #FFFFFF;
}

.drawer-close-icon {
    width: 16px;
    height: 16px;
    transform: rotate(180deg);
    cursor: pointer;
}

/* 遮罩层样式 */
.drawer-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 999;
}

.overlay-visible {
    opacity: 1;
}

:deep(.ant-input:focus, .ant-input:active) {
    border-color: none;
    /* 修改边框颜色 */
    box-shadow: none;
    /* 修改阴影颜色 */
}

:deep(.ant-slider-rail) {
    background-color: #272727 !important;
}

:deep(.ant-slider-rail:hover) {
    background-color: #272727 !important;
}

// :deep(.ant-slider:hover) {
//     background-color: #272727;
// }
:deep(.ant-slider-track) {
    background-color: #7569FF;
}

:deep(.ant-slider-handle) {
    box-shadow: none;
}

:deep(.ant-slider-handle)::after {
    box-shadow: none;
}

:deep(.ant-tabs-nav-list) {
    width: 100%;
    height: 48px;
}

:deep(.ant-tabs-nav-list .ant-tabs-nav) {
    width: 100%;
    border-bottom: 1px solid #fff;
    position: relative;
}

:deep(.ant-tabs-nav-list .ant-tabs-nav)::after {
    clear: both;
    display: table;
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    bottom: 1px;
    left: 0;
    border-radius: 1px;
    background: #ffffff;
}

:deep(.ant-tabs-nav-list .ant-tabs-tab) {
    border-bottom: 1px solid #35353B;
    width: 50%;
    font-family: MiSans;
    font-size: 16px;
    font-weight: 380;
    line-height: 24px;
    letter-spacing: 0em;
    text-align: center;
    margin: 0;
    color: #908F99;
    display: flex;
    align-items: center;
    justify-content: center;
}

:deep(.ant-tabs-nav-list .ant-tabs-tab-active) {
    font-weight: 360;
}

:deep(.ant-tabs-nav-list .ant-tabs-bar) {
    margin-bottom: 30px;
}
</style>
