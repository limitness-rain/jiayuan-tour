# 嘉园漫游 · Jiayuan Tour

从济海边出发，沿栋梁路过桥，去图书馆坐一会儿。也可以骑车回朋园，看看新宿舍亮灯后的样子。

我是同济大学校友 **liminxing**。我参考公开资料，把记忆里的嘉定校区做成了一个能在浏览器里散步的 3D 小游戏。欢迎校友回来走走，也欢迎对网页游戏感兴趣的朋友交流制作方法。

本项目全程使用 Codex GPT-6.3 Astra 生成。

> **校友个人作品，非官方，无营利目的，禁止商用。** 本项目与同济大学及其所属机构无隶属或合作关系，未经校方审核或背书。场景包含估算与虚构内容，请勿用于现实导航。详见[免责声明与使用说明](NOTICE.md)。

[下载单文件 HTML](https://github.com/limitness-rain/jiayuan-tour/raw/refs/heads/main/huangdu-dazhuan.html) · [查看操作](#怎么走) · [阅读代码示例](examples/README.md) · [反馈问题](https://github.com/limitness-rain/jiayuan-tour/issues)

![游戏首页，济海湖畔与嘉定校区图书馆](docs/lake.png)

## 怎么玩

1. 下载 [huangdu-dazhuan.html](huangdu-dazhuan.html) 并保存到本地。如果浏览器展示源码，请在 GitHub 文件页点击 **Download raw file**。
2. 用支持 WebGL 2 和 WebAssembly 的浏览器打开文件。电脑可直接双击，手机请先保存文件再用浏览器打开。无需安装依赖、注册或联网。
3. 点「进入校园」开始散步，或直接打开「建筑导览」，从 68 处建筑和景观中选择一处。拖动环视，点击月亮切换夜景，选「去楼下」即可到达。

存档保存在本机浏览器。清除站点数据、更换浏览器或移动文件后，原来的进度可能无法读取。设备运行较慢时可在设置里选择「流畅」。

## 怎么走

| 想做的事 | 键盘和鼠标 |
| --- | --- |
| 行走、转向 | W A S D 移动，鼠标拖动或方向键转向 |
| 跑步、跳跃、上下自行车 | Shift、空格、B |
| 打开地图、建筑导览 | M、V |
| 互动、进出开放建筑、选择楼层 | E、楼内按 F |
| 调整时间和天气、查看手记 | T、J |
| 拍照、隐藏界面、暂停 | C、H、P |

在手机上用左侧摇杆移动，右侧滑动转向。点屏幕上方的图标打开地图和导览，点底部的提示互动。

### 在「仰望星空」下抬头

在导览中选「仰望星空」，点「去这里」。第一次按 E 抬头，第二次按 E 登上连廊。沿着玻璃内圈走，可以从不同的楼端回到地面。

![游戏中的仰望星空天井](docs/skywalk.png)

### 从老朋园走到新宿舍

沿 4 号楼东侧的路向前走，能看到错落的三栋高楼。6、7、8 号楼均按公示方案中的地上 17 层建模。7 号楼带食堂，另两栋的楼号对应关系按规划图推定。新楼暂时只展示外观。

![游戏中的朋园新宿舍和楼前道路](docs/pengyuan.png)

## 制作和交流

场景使用 Three.js 实时渲染，地图、建筑、光照和声音都封装在单个 HTML 内。仓库提供可独立运行的游戏，以及[局部坐标变换和环境音合成](examples/README.md)两份可读示例。完整开发工程和可编辑的校园地图、模型没有在此发布。可用 [SHA256SUMS](SHA256SUMS) 核对下载文件。

**公开供阅读交流，禁止商用。** 作者原创内容未采用标准开源许可证。第三方组件各自的许可见 [Three.js](licenses/Three-LICENSE.txt) 和 [fflate](licenses/fflate-LICENSE.txt)。

## 参考资料与纠错

- 地名参考同济大学的[嘉定校区道路、楼宇及景观命名说明](https://www.tongji.edu.cn/info/1031/2512.htm)。
- 图书馆外观参考同济大学基建处的[嘉定校区图书馆介绍](https://jjc.tongji.edu.cn/tsjz/jdxq/jdxqtsg.htm)。
- 朋园新楼参考[上海嘉定的规划公示](https://m.thepaper.cn/newsDetail_forward_25069581)和[新楼启用报道](https://www.shobserver.com/sgh/detail?id=4050932)。

如发现建筑位置、楼号或操作有误，欢迎在 [Issues](https://github.com/limitness-rain/jiayuan-tour/issues) 留下地点、截图或复现步骤。涉及权利问题，请按[反馈说明](NOTICE.md#权利反馈)联系我。
