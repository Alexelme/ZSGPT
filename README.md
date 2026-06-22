# ZS前沿设计高端案例网站

React + Vite 单页展示网站，面向视觉设计、AI设计和品牌设计业务。

## 运行

```bash
npm install
npm run dev
```

Windows 也可以直接双击 `start-dev.cmd`。开发服务必须保持窗口开启，外置浏览器才能加载 React 组件。

## 构建

```bash
npm run build
```

## 素材替换

- 首页背景：`src/components/Lightfall.jsx`
- WhatsApp 二维码：`public/assets/qr-whatsapp.jpg`
- 微信二维码：`public/assets/qr-wechat.jpg`
- 原始案例图：放入 `source-assets/projects/`
- 网页案例图：优化后生成在 `public/assets/projects/`，并在数据文件里引用 `.webp`

替换 `source-assets/projects/` 中的 PNG 后，运行 `scripts/optimize_images.py` 生成网页使用的 WebP 版本。
