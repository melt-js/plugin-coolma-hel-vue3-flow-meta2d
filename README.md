# plugin-coolma-hel-vue3-flow-meta2d

Coolma 远程视图产物（只放产物，源码在 `ui-javascript/coolma-all` 的
`plugin-coolma-hel-vue3-flow-meta2d/`）。

移植的是 le5le 的**完整编辑器** `diagram-flow`（不是只有引擎的轻量组态图）：
图形库 / 图层 / 属性 / 动画 / 事件 / 代码视图都在，图形库支持拖拽建图元，
图表（echarts）与 UML 作为扩展包按需加载。

- HEL 清单：`hel-meta.json`
- 视图描述：`view.json`
- 独立演示：`index.html`
- 扩展图元：`extra/echarts.js`、`extra/uml.js`（引擎 `register()` 动态加载，不占主包）
- 内核与编辑器：le5le meta2d `@meta2d/*@2.0.1` + diagram-flow（MIT, Copyright le5le）

装进 Coolma：设置 → 外观 → 远程视图 → 填
`https://melt-js.github.io/plugin-coolma-hel-vue3-flow-meta2d/hel-meta.json`

不过水印：上游 MIT 授权保留品牌标识与署名，本产物未做任何去水印处理。
