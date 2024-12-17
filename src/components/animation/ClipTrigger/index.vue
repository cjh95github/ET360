<template>
    <!-- 内饰切换容器 -->
    <div class="module">
        <img src="./banner1.jpg" alt="">
    </div>

    <div class="container" ref="chairwrapRef">
        <div class="imgs" :style="{ height: _innerHeight + 'px' }">
            <template v-for="(item, index) in imgUrls" :key="index">
                <img :src="item" class="img" alt="Image description" :style="getItemStyle(index)" />
            </template>
            <!-- <div>
                <img src="./chair1.avif" class="img" alt="Image description">
            </div> -->
        </div>
    </div>

    <div class="module">
        <img src="./banner2.jpg" alt="">
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, reactive, nextTick } from 'vue';

const _innerHeight = ref(window.innerHeight)

const chairwrapRef = ref(null)

const imgUrls = reactive([
    '/docs/@fs/Users/vaefbw/Documents/chery/chery-ui-demo/src/components/animation/ClipTrigger/chair1.avif',
    '/docs/@fs/Users/vaefbw/Documents/chery/chery-ui-demo/src/components/animation/ClipTrigger/chair2.avif',
    '/docs/@fs/Users/vaefbw/Documents/chery/chery-ui-demo/src/components/animation/ClipTrigger/chair3.avif'
])

const styles: Array<{ zIndex: number, clipPath: String }> = reactive([
    { zIndex: 1, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
    { zIndex: 2, clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
    { zIndex: 3, clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' }
]);

const getItemStyle = (index: number) => {
    return styles[index];
};

const handleScroll = async () => {
    await nextTick();
    const rateStep = 1 / (imgUrls.length - 1);
    if (chairwrapRef.value) {
        const { top } = chairwrapRef.value.getBoundingClientRect();
        // console.log(top, 888)

        if (top > 0) return;
        const rate = Math.abs(top) / innerHeight;
        for (let i = 0; i < styles.length; i++) {
            if (i !== 0) {
                const startRate = rateStep * (i - 1);
                const endRate = startRate + rateStep > 1 ? 1 : startRate + rateStep;
                if (rate < startRate || rate > endRate) return;
                const res: number = Number((((rate - startRate) / rateStep) * 100).toFixed(2));
                console.log("i:", i, "res:", res, 100 - res)
                styles[i]['clipPath'] = `polygon(0% ${100 - res}%, 100% ${100 - res}%, 100% 100%, 0% 100%)`;
            }
        }
    }
}

onMounted(async () => {
    window.addEventListener("scroll", handleScroll)
})

onUnmounted(async () => {
    window.removeEventListener("scroll", handleScroll)
})


</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.module {
    height: 100vh;
}

.module {
    position: relative;
}

.module img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.container {
    position: relative;
    height: 200vh;

    .imgs {
        position: sticky;
        overflow: hidden;
        inset-block-start: 0px;
        height: 100vh;

        .img {
            position: absolute;
            width: 100%;
            height: 100%;
            left: 0;
            top: 0;
        }
    }
}
</style>
