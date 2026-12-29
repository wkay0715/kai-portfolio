# 凯 · 交互动效设计师

[在线浏览](https://lin-motion-edu-29x86.fizzyoffer16.chatgpt.site)

个人作品集，包含三个可以动手体验的教育设计项目。

- **开学倒计时**　滚动页面，手机随手势转动、放大。打开作品详情，可以查看从报到准备到开学当天的任务。
- **课表实验室**　切换选修课班次，观察两节冲突的课程如何错开。
- **纸飞机环球记**　拖动时间轴，对照北京、伦敦和纽约的当地时间。

## 本地预览

用 Google Chrome 打开根目录里的 `index.html` 就能离线浏览。页面使用原生 HTML、CSS、JavaScript 和内嵌 SVG，支持移动端和系统的「减少动态效果」设置。

## 修改与构建

在 `src/kai.html` 修改文案和示例邮箱。页面样式位于 `src/kai.css`、`src/kai-more.css`，交互逻辑位于 `src/kai.js`。滚动动画由 `src/motion.css` 和 `src/motion.js` 控制。

安装 Node.js 后，在项目根目录执行以下命令即可生成单文件网页，无需安装依赖。

```sh
node build.mjs
node build.mjs --check
```

发布时，请将生成的 `index.html` 和改动的源码一起提交。
