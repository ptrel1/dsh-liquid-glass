    // Layer: Right sidebar (dockkit) glass island — added for DSH 0.3.0.
    // 0.3.0 新增右侧栏（dockkit）：默认是贴边方形面板；这里按左栏/正文同一套
    // 「玻璃岛」语言包一层（28px shell 圆角 + gutter 内缩 + 模糊），
    // 让三栏（左/中/右）使用同一套圆角与材质语言。
    var cssRightbarIsland = String.raw`
/* Right sidebar column. Keep official layout; only paint the glass plate. */
body[data-dsh-liquid-glass] [data-rightbar-col] {
  background: transparent;
  position: relative;
  z-index: 3;
}

/* 不要覆写官方 .P3OORG_panel 的 position:absolute; top:0; bottom:0; right:0。
   写成 relative 会让面板退回「内容高度」（"开始" 页实测 642px），
   玻璃岛只画到中段就断掉，下面露出壁纸。absolute 本身已是 ::before 的
   定位祖先，无需再声明 relative。 */
body[data-dsh-liquid-glass] [data-sidebar-right-panel] {
  isolation: isolate;
  background: transparent;
}

/* 与左栏 sidebar-island 对称：左侧 4px split、右侧 8px gutter、上下 6/8px。
   这样右栏不再是贴边直角板，而是浮在壁纸上的玻璃岛。
   必须带 [data-sidebar-right-open]：右栏关闭时官方只是 aria-hidden +
   pointer-events:none，面板仍以 864px 宽绝对定位留在 DOM 里（x=1056），
   不加判断会在关闭状态下盖住会话并把它糊掉。 */
body[data-dsh-liquid-glass] [data-sidebar-right-panel][data-sidebar-right-open]::before {
  content: '';
  position: absolute;
  top: var(--lg-title-top);
  left: var(--lg-island-split);
  right: var(--lg-pane-gutter);
  bottom: var(--lg-pane-gutter);
  z-index: -1;
  pointer-events: none;
  background: var(--lg-shell-bg);
  background-clip: padding-box;
  overflow: hidden;
  /* 同标题岛：不叠 clip-path，避免削掉圆角处 1px 描边。 */
  -webkit-backdrop-filter: blur(var(--lg-blur-shell)) saturate(var(--lg-lens-saturate));
  backdrop-filter: blur(var(--lg-blur-shell)) saturate(var(--lg-lens-saturate));
  border-radius: var(--lg-radius-shell);
  box-shadow: inset 0 1px 0 var(--lg-highlight), inset 0 0 0 1px var(--lg-border);
}

/* Dockkit / 右栏内容层保持透明，让玻璃岛透上来（卡片/按钮保留自身圆角）。 */
body[data-dsh-liquid-glass] [data-sidebar-right-panel] [data-dockkit-pane],
body[data-dsh-liquid-glass] [data-sidebar-right-panel] [data-dockkit-pane-body],
body[data-dsh-liquid-glass] [data-sidebar-right-panel] [data-dockkit-strip],
body[data-dsh-liquid-glass] [data-sidebar-right-panel] [data-sidebar-right-tab],
body[data-dsh-liquid-glass] [data-sidebar-right-panel] [data-sidebar-right-guide] {
  background: transparent;
}

/* 官方 dockkit 在第 0 列 tabHost 左侧画 0.5px 分隔线（--dsw-alias-border-l4）;
   玻璃岛已有自己的 1px 描边，这条官方白线夹在两岛之间很突兀。
   改成透明而不是 border-left:none，保留 1px 布局宽度避免内容左移。 */
body[data-dsh-liquid-glass] [data-sidebar-right-panel] [data-dockkit-host='dock'][data-dockkit-column='0'] > [data-dockkit-pane] {
  border-left-color: transparent;
}

/* 移动端 GPU 降级：与侧栏/正文一致，仅保留原生 blur()。 */
@media (max-width: 800px) {
  body[data-dsh-liquid-glass] [data-sidebar-right-panel][data-sidebar-right-open]::before {
    -webkit-backdrop-filter: blur(var(--lg-blur-shell)) saturate(var(--lg-lens-saturate));
    backdrop-filter: blur(var(--lg-blur-shell)) saturate(var(--lg-lens-saturate));
  }
}
`
