# MappingOut 1.5.0 发布验收

2026 年 11 月 30 日完成发布和 ZimaOS 更新。

## 校对与测试

五套繁英资料的 133,869 个字段均完成代理校对。待校对字段和英文基线缺口均为零。最后一轮复核 338 项数值提示，修订 67 个字段。其余 294 项扫描提示均有逐项结论。人工批准、游戏内核验与 Friz Quadrata Std 分发授权仍待完成。正式校验使用绑定 1.5.0 和资料指纹的发布例外。[第 375 轮验收](full-text-proofreading-pass-375.md) · [版本说明](../releases/desktop-release-notes.md)

容器发布前修正旧译名测试资料，并让浏览器验收直接比对服务器响应与已提交的资料。正式容器流水线通过 1,337 项单元测试和 46 项 amd64 浏览器测试。两个原生架构均通过最终镜像 HTTP 验收。[正式容器流水线](https://github.com/zhubby/mappingout/actions/runs/46393739601) · [main 流水线](https://github.com/zhubby/mappingout/actions/runs/46393544323)

## 公开制品

桌面标签 `desktop-v1.5.0` 指向 `40a1ef6fb4b9383dd117fb3db1b840481b99108b`。Windows x64、Windows x86 与 macOS arm64 均完成正式构建和原生测试。10 项公开资产的 SHA-256、三个程序更新签名及资源频道签名均通过核验。资源包内 3,713 个文件与本地发布资料逐项一致。[GitHub Release](https://github.com/zhubby/mappingout/releases/tag/desktop-v1.5.0) · [桌面流水线](https://github.com/zhubby/mappingout/actions/runs/46390886562)

容器标签 `container-v1.5.0` 指向 `5a1477c307fc3c4369030f6f6ea949362df58f53`，包含容器浏览器验收和发布流程修复。两个标签的应用、资料、依赖与镜像构建输入一致。GHCR 的 `1.5.0` 和 `latest` 同时指向含 `linux/amd64` 与 `linux/arm64` 的 OCI 索引 `sha256:a86a78c641599354860009dcbb66a28300c2c4a1441a32d48b0c244da1624ba5`。[GHCR](https://github.com/zhubby/mappingout/pkgs/container/mappingout)

Cloudflare Worker `mappingout-web` 部署版本 `26db11d6-5b43-4c8e-8272-73865c6fccfc`。生产首页、Service Worker、离线清单和五套繁英资料共 13 个 HTTP 响应与本地正式构建逐字节一致。[Cloudflare 站点](https://mappingout-web.zhubby.workers.dev/)

## ZimaOS

通过 ZimaOS 原应用的管理页面将镜像从 `1.4.10` 更新到 `1.5.0`。重开编辑器读回配置，只有镜像标签不同。原端口 `18881:8080` 与运行限制均已保留。Dozzle 显示容器 `custom__7ulpmykp-mappingout-1` 健康。外部 `/healthz` 与容器内 `/healthz` 均返回 `ok`。容器内以 UID 和 GID `101` 运行，13 个 HTTP 响应的 SHA-256 与正式构建一致。[ZimaOS 应用](http://192.168.11.35:18881/)

浏览器打开繁中主页和活动日历，日历显示七项当前活动。远程验收连接发生间歇性 TCP 和资料读取超时，职业技能页的远程浏览器验收仍待通过。回滚所需的旧 YAML、读回配置及容器内 HTTP 核验记录保存在本地 `releases/verification-1.5.0/`。

[PROTOCOL]: Update this header on change, then check AGENTS.md
