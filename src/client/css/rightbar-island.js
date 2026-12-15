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

body[data-dsh-liquid-glass] [data-sidebar-right-panel] {
  position: relative;
  isolation: isolate;
  background: transparent;
}

/* 与左栏 sidebar-island 对称：左侧 4px split、右侧 8px gutter、上下 6/8px。
   这样右栏不再是贴边直角板，而是浮在壁纸上的玻璃岛。 */
body[data-dsh-liquid-glass] [data-sidebar-right-panel]::before {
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
  clip-path: inset(0 round var(--lg-radius-shell));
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

/* 移动端 GPU 降级：与侧栏/正文一致，仅保留原生 blur()。 */
@media (max-width: 800px) {
  body[data-dsh-liquid-glass] [data-sidebar-right-panel]::before {
    -webkit-backdrop-filter: blur(var(--lg-blur-shell)) saturate(var(--lg-lens-saturate));
    backdrop-filter: blur(var(--lg-blur-shell)) saturate(var(--lg-lens-saturate));
  }
}
`
