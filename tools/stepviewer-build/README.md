# STEP / FCStd viewer build (vendor/stepviewer)

工作台文件柜的 STEP/STP 与 FreeCAD FCStd 3D 预览使用 AIfix_contouring_front 的
解析与渲染核心（three.js + occt-import-js）+ JSZip，在这里预打包成一个 IIFE，
避免工作台引入构建步骤。

## 产物

- `public/vendor/stepviewer/stepviewer.js`（window.StepViewer）
- `public/vendor/stepviewer/occt-import-js.wasm`（约 7.3MB，application/wasm）
- `public/vendor/stepviewer/step-worker.js` + `occt-import-js.js`（后台解析 Worker：主线程不阻塞，可中途取消；大模型自动跳过特征边；同时处理 STEP 与 FCStd 的 BREP 实体）

## 构建

```bash
# 依赖：esbuild 与本机已安装的 AIfix_contouring_front/node_modules（含 jszip）
npm install
node build.mjs
# 可用 FRONTEND_MODULES 覆盖前端依赖目录
FRONTEND_MODULES=/path/to/AIfix_contouring_front/node_modules node build.mjs
```

## 来源与改动

- `src/stepParser.js` 来自 `AIfix_contouring_front/src/services/stepParser.js`：
  - `locateFile` 改为 `/vendor/stepviewer/occt-import-js.wasm`（支持 `window.STEPVIEWER_WASM_URL` 覆盖）
  - 新增 `parseBrepBuffer()` 给 FCStd 主线程兜底
- `src/useThreeScene.js` 来自 `.../composables/useThreeScene.js`：
  - 两个 `@/utils` 导入改为本地 `utils.js`（函数原样内联）
- `src/fcstdParser.js` 来自 `fcstd-web/src/fcstdParser.js`：
  - 去掉独立 Worker/STEP 部分，改为 `opts.parseBrepJobs()` 回调；保留 Document.xml/GuiDocument.xml 解析、容器 Placement、颜色与可见性处理
  - FCStd 是 ZIP：Document.xml → Part/PartDesign 的 `<Part file="...brp">` → occt `ReadBrepFile`；对象自身 Placement 已在 BREP 中，只额外乘祖先容器 Placement
  - 颜色兼容三代：FreeCAD 1.0+ 的 `ShapeAppearance`（PropertyMaterialList，24 字节/条：ambient/diffuse/specular/emissive + shininess/transparency，取 diffuse 逐面涂色）、旧版 `DiffuseColor`、更旧的单个 `ShapeColor`
- `src/faceAnalysis.js`（选面信息）：
  - occt 只给三角面范围，不给 B-rep 曲面参数；这里按面三角云拟合平面 / 圆柱 / 圆锥 / 球面 / 自由曲面
  - 圆柱/圆锥共用“法向与轴夹角恒定”性质，取法向协方差最小特征向量为轴；圆柱再拟合截面圆，圆锥拟合半径随轴长的线性变化
  - 用角度覆盖判断完整/部分（圆柱/圆锥）、面积占比判断球面覆盖；返回半径、直径、轴向高度、法向、轴线/轴心、锥顶/半锥角、球心、面积、包围盒、三角面数等
  - 数值来自网格拟合，单位沿用模型单位，不替代精确 B-rep 查询
- `src/viewer.js` 为工作台封装：`initParser / createViewer / load / setVisible / setOpacity / fitView / resetView / setStandardView / zoomBy / renderOnce / dispose`
  - 加载期间给 rAF 加 setTimeout 兜底（后台标签分帧构建不卡死）
  - 每次操作后同步重绘一次（rAF 被暂停时也有反馈）
  - `load()` 通过 ZIP 魔数自动分流 STEP / FCStd；FCStd 的 BREP 网格化走 Worker，失败回退主线程
  - 选面：`setPickMode('face')` + `onFacePick(cb)`，内部用 `handleFaceSelection + getFaceDetail`；`clearFaceSelection()` 清高亮

升级前端 3D 逻辑时：重新拷贝两个源文件、重打上述补丁、`node build.mjs`，再覆盖 vendor 并升 `app.js` 里的 `stepviewer.js?v=`。

## FCStd 已知限制

- 二进制 BREP（`.bin`，FreeCAD 的 SaveBinaryBrep）不支持，会提示在 FreeCAD 里关闭该选项后重存。
- `App::Link`、草图/2D/基准几何不渲染。
- 逐面颜色暂按整体色显示；无颜色对象用 FreeCAD 灰。
