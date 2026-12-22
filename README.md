# Choose Life · Trainspotting (1996)

2026-12-22 · CachyOS · 普通 GNOME 51 专用。按 Super 搜索 Choose Life。点缩略图换背景，右上角切换 Faded Orange 和 Oxblood。00 返回原来的铁路照片。配色与壁纸独立。没有自动轮播或后台服务。

![Choose Life · 00–13 壁纸选片](previews/small.jpg)

[褪色橙](palettes/orange.json) · [暗红](palettes/red.json) · [Shell 主题](themes/choose-life@local) · [Kitty 与 Fish](profiles) · [调色脚本](scripts/print.mjs)

## 仓库范围

这是 2026-12-22 的个人桌面设计存档。扩展、两套配色、终端配置、壁纸成品、调色稿和选片缩略图都在仓库中。电影素材来自《猜火车》，[来源清单](originals/sources.tsv)随项目保留。预览图由壁纸直接拼版。

**新克隆的副本不能直接运行下方安装或回滚命令。** 这些命令面向已有本机环境。私人回退目录 `backups/` 不进 Git，入口启动时会读取其中的原终端列表。重建环境时请从本机另行保留的备份恢复原配置，核对启动器和改键文件中的绝对路径。00 原图在 `originals/trainspotting-grey-red.png`，本机使用 `~/Pictures/Wallpapers/` 下的同名副本。请勿用空文件伪造回退数据。

只想取用设计时，可直接使用 [13 张局部留色壁纸](wallpapers/selective-color)、[橙版 Kitty](profiles/orange.conf) 或 [红版 Kitty](profiles/red.conf)。锁屏使用第 13 张。应用片段均为可选项。

## 入口

在本目录执行以下命令。

```sh
./choose-life                # 图库
./choose-life wall 07        # 台球桌
./choose-life wall 00        # 原铁路图
./choose-life theme orange   # 褪色橙
./choose-life theme red      # 暗红
./choose-life rollback       # 恢复项目开始前的设置
./choose-life apply          # 重装项目入口，恢复 00 与橙版
```

回滚仅恢复仍指向项目最后一张壁纸的深浅色键、仍指向项目的终端命令，并从扩展列表中移出本项目。清理本项目安装的未修改启动器及扩展副本，保留本目录、素材和备份。应用前请确认希望替换当前壁纸。先回滚再移动项目。

## 选片

[索引](previews/contact.jpg) · [外屏 16∶9 中心裁切](previews/16x9.jpg) · [每张原图的来源](originals/sources.tsv)

- 00 是铁路原图，始终作为默认值。07 是原来的台球桌。01–06 和 11–13 是新增的 9 张局部留色剧照，替换原海报。原图库和切换前配置保存在 backups/stills。原始海报素材保留在 originals，不在图库显示。
- 保留 [电影剧照](https://www.themoviedb.org/movie/627-trainspotting/images/backdrops) 的人物和构图，仅调整灰度与局部颜色。01 参考了 AI 试色，所有新增成品都直接使用源照片像素。grades 是无边距调色稿，wallpapers 适配 2560×1600。仅手动切换，无轮播。
- 可用 pnpm install --frozen-lockfile，依次执行 node scripts/print.mjs 和 node scripts/sheet.mjs 重建。排版字体 Nimbus Sans Bold 只用于索引。运行图库无需 Node。

## 安装与边界

- GNOME 背景仅设置 org.gnome.desktop.background 的 picture-uri 与 picture-uri-dark。zoom 维持原值。原生锁屏背景由 lock.js 在 unlock-dialog 模式显示 13，模糊 16、亮度 0.74，保持桌面 00。依赖 Shell 51 的内部背景结构，重登后生效，不修改认证。应用搜索入口为 ~/.local/share/applications/choose-life.desktop。
- ~/.local/share/gnome-shell/extensions/choose-life@local 只在普通 GNOME 的 user 模式加载 CSS。保留工作区指示器形状和状态，调整面板、总览、Dash 和快捷开关的颜色。同时为 Kimpanel 横排候选、WowType 展开网格和语音浮条设置配色。语音麦克风和波形仍由上游程序自绘。隔离实测两种颜色的普通候选高亮，未实测网格、语音和真实输入。调色板在 palettes。当前会话未发现新扩展，已加入 enabled-extensions，下次正常登录后检查 gnome-extensions info choose-life@local。扩展限 51，升级后请先验证。
- Super+Enter 对应 GNOME 自定义键 desk-terminal 的 command。scripts/terminal 仍启动 Kitty，额外加载 profiles 下的独立配色和 Fish 欢迎函数。配色仅在新开窗口生效。保留 MesloLGS Nerd Font Mono 12、系统 Adwaita Sans 11 和原中文回退。终端背景 #151515，70% 不透明度，background_blur 6，实际半径由 Mutter 决定，Fastfetch 沿用原信息项，显示 profiles/choose.txt 中的双色 ASCII 字符。GNOME 专用启动器 Kitty — Choose Life 和 ~/.config/gnome-xdg-terminals.list 同样使用此配置。直接启动 /usr/bin/kitty 仍用原有图片。回滚时恢复未被另行修改的 GNOME 终端列表。
- profiles/orange 与 profiles/red 内的 Obsidian、VS Code 和 Zen 片段仅供选择，未启用，未做应用内验证。未发现 code 命令。GTK、Qt、Nautilus、光标、图标及浏览器配置均未修改。
- Niri 入口 /usr/local/bin/niri-dms-session 指向 ~/.config/niri/dms.kdl。DMS 根据自己的 SessionData 与屏幕名称选图。Niri Qt 使用 gtk3 平台主题，故保留共享 GTK、字体与外观键。scripts/audit 检查关键文件与四组 dconf 摘要。最新审计在 backups/lock。GNOME 的 xremap 规则已更新，另观察到 NumLock 状态写入，未改触控板或 Niri。Niri 校验通过，未登录。GNOME 原本关闭动态工作区，固定 9 个，动画开启，未动。
- 当前 GNOME 已回读键值，主会话拒绝 D-Bus 截图。隔离 GNOME 51.2 实测扩展 ACTIVE、两套配色、桌面、总览、快捷设置、文件管理器、Kitty 与图库。测试用独立会话总线与临时家目录，未在主会话模拟按键。未实测锁屏、物理外屏、实际 133% 缩放下的完整交互和重新登录。重复应用与回滚在隔离设置库验证。未安装系统包。


## 2026-12-22 · 输入与恢复

- 当前会话额外使用 Kimpanel 的 user.css 提供橙色候选框，保留原 stylesheet.css。下次登录后扩展的样式支持双色切换。语音波形与麦克风由 WowType 绘制，仍可能是绿色。
- 普通 GNOME 的 Kitty 左 Alt+V 由 ~/.config/xremap/gnome.yml 调用 scripts/kitty-paste。仅在该快捷键触发时查询剪贴板格式。两次检测到 Kitty 焦点后，经已有的 ydotool 服务对图片发送 Ctrl+V，文本发送 Ctrl+Shift+V。物理 Ctrl+C 不变。查询失败时不发送按键。
- 项目 rollback 还会恢复内容仍匹配项目版本的 GNOME 改键文件，移除本项目新增且未修改的 Kimpanel user.css。已加载的样式可能保留到下次登录。若改键文件已有后续调整，按 backups/lock/gnome.yml 与 profiles/gnome.yml 的差异手动合并。
- 在隔离 GNOME 51.2 中检查原生 UnlockDialog 实例背景、恢复默认模糊、半透明 Kitty 和 Kimpanel 高亮。用模拟按键代替宿主 ydotool，测试图使终端收到 Ctrl+V，测试文字粘贴成功。未操作主会话的私人剪贴板，未实测物理 Alt+V、真实锁屏和认证。
