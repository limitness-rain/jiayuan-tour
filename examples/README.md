# 两个实现片段

以下代码摘自《嘉园漫游》，作者 liminxing。仅供非商业阅读、学习和技术交流，**禁止商用**。详见[使用说明](../NOTICE.md)。

## 让门窗跟着整栋楼旋转

建筑的方位不同，门窗的位置可以始终相对楼体中心填写。[local-frame.js](local-frame.js) 中的 `basisFor` 接收一个绘制长方体的函数，返回局部坐标系的构造函数。地面使用 x、z 轴，高度使用 y 轴，角度用弧度表示。

```js
import { basisFor } from './local-frame.js'

const frame = basisFor(console.log)
const building = frame(100, 200, Math.PI / 2)
console.log(building.pt(3, 2))  // [98, 203]
building.b(3, 1, 2, 2, 2, 0.1, 'glass', 0x89afc0)
```

`pt` 先旋转平面上的局部偏移，再平移到楼体中心。`b` 做同样的变换，把高度、尺寸、材质、楼体角度和颜色一并交给绘制函数。把示例中的 `console.log` 换成绘制函数，就能让窗户和楼体同步转向。

## 用浏览器合成风雨和鸟鸣

[sound.js](sound.js) 使用 Web Audio API。它循环播放一段随机噪声，再用低通滤波器改变听感。进入室内时降低截止频率，模拟墙体对高频声音的衰减。白天的鸟鸣由两段短促的变频音组成。

```js
import { audio, ambiance } from './sound.js'

let enabled = false
const button = document.querySelector('button')
button.onclick = () => {
  enabled = !enabled
  audio(enabled)
  button.textContent = enabled ? '关闭声音' : '开启声音'
}
setInterval(() => {
  if (enabled) ambiance(0, 9, false)
}, 100)
```

在同目录的测试页放一个按钮，把代码写在 `<script type="module">` 里，通过本地 HTTP 服务打开。点击按钮后浏览器才会启动声音。把 `ambiance(0, 9, false)` 改为 `ambiance(2, 9, false)` 可听雨声，把第三个参数改为 `true` 可对比室内效果。
