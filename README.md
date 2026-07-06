# frontend-huanggua

黄瓜地块 3D 模型资源仓库，用于前端页面集成。

## 文件说明

- `assets/cucumber-field.glb`: 最终黄瓜地块 GLB 模型，已包含地块、人字架、网格、黄瓜植株、叶片和黄瓜果实。
- `index.html`: 最小可运行预览页，使用 `<model-viewer>` 直接加载 GLB。
- `src/CucumberFieldViewer.jsx`: React 示例组件，供前端项目复制使用。

这个仓库只包含黄瓜地块成品模型。单株黄瓜模型不是运行依赖，所以没有上传。

## 本地预览

在仓库根目录启动一个静态服务：

```bash
python -m http.server 8017 --bind 127.0.0.1
```

然后打开：

```text
http://127.0.0.1:8017/
```

也可以用任意前端静态服务，例如 `vite preview`、`serve`、`http-server`。

## 集成到前端项目

最简单的方式是把模型复制到前端项目的静态资源目录：

```text
public/models/cucumber-field.glb
```

然后在页面中使用：

```html
<script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="/models/cucumber-field.glb"
  camera-controls
  shadow-intensity="0.85"
  exposure="1"
  environment-image="neutral"
  camera-orbit="35deg 62deg 8.5m"
  field-of-view="30deg">
</model-viewer>
```

React 项目可以参考 `src/CucumberFieldViewer.jsx`。

## 注意

- GLB 文件约 8 MB，建议前端项目启用静态资源缓存。
- 如果模型显示为空白，先确认 GLB 路径是否正确，以及页面是否允许加载 WebGL。
- 这个模型是地块成品，不需要再加载单株黄瓜模型。
