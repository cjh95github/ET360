# WebGL 调用 Unity 方法实现说明

## 概述

在 WebGL 环境中与 Unity 进行交互时，核心是先定义并获取 `unityInstance` 对象，再通过该对象调用 Unity 中的方法。同时，Unity 也能将处理结果（如生成的图片）传递给 WebGL 页面。以下是基于 `Index.html` 的具体实现代码及说明。

## 一、定义并获取 unityInstance

`unityInstance` 是 WebGL 与 Unity 交互的核心实例，通过 `createUnityInstance` 方法创建，具体代码如下：



```
script.onload = () => {

 createUnityInstance(canvas, config, (progress) => {

   // 更新加载进度条
   document.querySelector("#unity-progress-bar-full").style.width = 100 \* progress + "%";

 }).then((instance) => {

   // 保存 Unity 实例
   unityInstance = instance;

   // 隐藏加载条
   document.querySelector("#unity-loading-bar").style.display = "none";

   // 为全屏按钮绑定事件
   document.querySelector("#unity-fullscreen-button").onclick = () => {

     unityInstance.SetFullscreen(1);

   };

  

   // 为调试按钮添加点击事件监听器
   document.getElementById("debug-button-1").addEventListener("click", debugMethod1);

   document.getElementById("debug-button-2").addEventListener("click", debugMethod2);

 }).catch((message) => {

   alert(message);

 });

};
```

**代码解析**：



*   `createUnityInstance` 用于初始化 Unity 实例，参数包括画布元素、配置信息和进度回调函数

*   初始化成功后，将实例赋值给 `unityInstance`，并隐藏加载条

*   绑定全屏按钮事件，点击时调用 `unityInstance.SetFullscreen(1)` 进入全屏模式

*   为两个调试按钮分别绑定点击事件，触发对应的方法

## 二、按钮事件监听方法案例

以下是两个调试按钮的点击事件处理方法，用于调用 Unity 中的方法：

### 1. debugMethod1 方法



```
function debugMethod1() {

 if (!unityInstance) {

   unityShowBanner("Unity 实例尚未初始化", "warning");

   return;

 }

 // 调用 Unity 中的无参方法
 unityInstance.SendMessage('ShotScreenPlugin', 'ScreenShot');

 unityShowBanner("已请求获取图片，正在处理...", "info");

}
```

**功能说明**：



*   先检查 `unityInstance` 是否初始化，未初始化则显示警告信息

*   初始化完成后，通过 `SendMessage` 调用 Unity 中 `ShotScreenPlugin` 对象的 `ScreenShot` 方法（无参数）

*   显示信息提示，告知用户请求已发送

### 2. debugMethod2 方法



```
function debugMethod2() {

 if (!unityInstance) {

   unityShowBanner("Unity 实例尚未初始化", "warning");

   return;

 }

 // 调用 Unity 中的带参方法
 unityInstance.SendMessage('ShotScreenPlugin', 'ScreenShot', 960, 540);

 unityShowBanner("已请求获取图片，正在处理...", "info");

}
```

**功能说明**：



*   同样先检查 `unityInstance` 是否初始化

*   调用 Unity 中 `ShotScreenPlugin` 对象的 `ScreenShot` 方法，并传递两个参数（960 和 540，通常代表宽和高）

*   显示信息提示，告知用户请求已发送

## 三、从 Unity 端接收图片数据并处理

当 Unity 生成图片成功后，会调用 `index.html` 中定义的全局方法 `receiveRenderImage`，将图片相关数据传递给 WebGL 页面，由页面进行处理并转换成图片。

### receiveRenderImage 方法



```
// 接收从Unity发送的图片并显示
window.receiveRenderImage = function(byteView, width, height) {

 const canvas = document.createElement('canvas');

 canvas.width = width;

 canvas.height = height;

 const ctx = canvas.getContext('2d');

 ctx.putImageData(new ImageData(new Uint8ClampedArray(byteView), width, height), 0, 0);

 const url = canvas.toDataURL('image/png');

 const imageElement = document.getElementById('rendered-image');
 const overlay = document.getElementById('image-overlay');

 imageElement.src = url;

 overlay.style.display = 'flex';

 unityShowBanner("成功接收图片", "info");

}
```

**功能说明**：



*   该方法为全局方法，供 Unity 端调用，用于接收 Unity 传递过来的图片数据，包括图片数组指针（`byteView`）、图片宽度（`width`）和图片高度（`height`）

*   在方法内部，首先创建一个 `canvas` 元素，并设置其宽高与接收的图片宽高一致

*   通过 `getContext('2d')` 获取 2D 渲染上下文，使用 `putImageData` 方法将图片数据绘制到画布上，其中 `new Uint8ClampedArray(byteView)` 用于将图片数组指针转换为合适的数组格式

*   调用 `canvas.toDataURL('image/png')` 将画布内容转换为 PNG 格式的图片 URL

*   获取页面中的图片元素（`rendered-image`）和覆盖层元素（`image-overlay`），将转换后的图片 URL 设置为图片元素的源，并显示覆盖层

*   最后调用 `unityShowBanner` 显示 “成功接收图片” 的信息提示

## 四、关键方法说明



*   `unityInstance.SendMessage(objectName, methodName, [param1, param2, ...])`：WebGL 调用 Unity 方法的核心接口


    *   `objectName`：Unity 场景中接收消息的对象名称

    *   `methodName`：需要调用的 Unity 脚本中的方法名

    *   可选参数：可传递多个参数给 Unity 方法

*   `unityShowBanner(message, type)`：用于显示提示信息，`type` 可指定信息类型（如 "warning" 警告、"info" 信息）

*   `window.receiveRenderImage(byteView, width, height)`：WebGL 接收 Unity 传递的图片数据的核心方法


    *   `byteView`：图片数组指针，指向 Unity 端生成的图片像素数据

    *   `width`：图片的宽度

    *   `height`：图片的高度

通过以上代码，WebGL 页面可以与 Unity 进行双向交互，既能够通过前端按钮调用 Unity 方法，也能够接收 Unity 传递的图片数据并进行处理显示。