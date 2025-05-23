<template>
  <van-nav-bar title="image" />
  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-image
      width="100"
      height="100"
      src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
    />
  </div>

  <div class="h2">填充模式</div>
  <div class="wrapper">
    <van-space wrap>
      <div>
        <van-image
          width="100"
          height="100"
          fit="contain"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">contain</div>
      </div>
      <div>
        <van-image
          width="100"
          height="100"
          fit="cover"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">cover</div>
      </div>
      <div>
        <van-image
          width="100"
          height="100"
          fit="fill"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">fill</div>
      </div>
      <div>
        <van-image
          width="100"
          height="100"
          fit="none"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">none</div>
      </div>
      <div>
        <van-image
          width="100"
          height="100"
          fit="scale-down"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">scale-down</div>
      </div>
    </van-space>
  </div>

  <div class="h2">图片位置</div>
  <div class="wrapper">
    <van-space wrap>
      <div>
        <van-image
          width="95"
          height="95"
          fit="cover"
          position="left"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">cover</div>
        <div style="text-align: center">left</div>
      </div>
      <div>
        <van-image
          width="95"
          height="95"
          fit="cover"
          position="center"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">cover</div>
        <div style="text-align: center">center</div>
      </div>
      <div>
        <van-image
          width="95"
          height="95"
          fit="cover"
          position="right"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">cover</div>
        <div style="text-align: center">right</div>
      </div>
      <div>
        <van-image
          width="95"
          height="95"
          fit="contain"
          position="top"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">contain</div>
        <div style="text-align: center">top</div>
      </div>
      <div>
        <van-image
          width="95"
          height="95"
          fit="contain"
          position="center"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">contain</div>
        <div style="text-align: center">center</div>
      </div>
      <div>
        <van-image
          width="95"
          height="95"
          fit="contain"
          position="bottom"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">contain</div>
        <div style="text-align: center">bottom</div>
      </div>
    </van-space>
  </div>

  <div class="h2">圆形图片</div>
  <div class="wrapper">
    <van-space wrap>
      <div>
        <van-image
          round
          width="95"
          height="95"
          fit="contain"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">contain</div>
      </div>
      <div>
        <van-image
          round
          width="95"
          height="95"
          fit="cover"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">cover</div>
      </div>
      <div>
        <van-image
          round
          width="95"
          height="95"
          fit="fill"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">fill</div>
      </div>
      <div>
        <van-image
          round
          width="95"
          height="95"
          fit="none"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">none</div>
      </div>
      <div>
        <van-image
          round
          width="95"
          height="95"
          fit="scale-down"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <div style="text-align: center">scale-down</div>
      </div>
    </van-space>
  </div>

  <div class="h2">加载中提示</div>
  <div class="wrapper">
    <van-space>
      <div>
        <van-image
          width="100"
          height="100"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/ca.jpeg"
        >
        </van-image>
        <div style="text-align: center">默认提示</div>
      </div>

      <div>
        <van-image width="100" height="100">
          <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
        <div style="text-align: center">自定义提示</div>
      </div>
    </van-space>
  </div>

  <div class="h2">加载失败</div>
  <div class="wrapper">
    <van-image width="100" height="100" src="https://fastly.jsdelivr.net/npm/@vant/assets/c.jpeg">
      <template v-slot:error>加载失败</template>
    </van-image>
  </div>
</template>
<style scoped>
.wrapper {
  padding: 0 16px;
}
</style>
