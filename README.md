# Tailscale Proxy Configs

用于在 Stash（iOS / iPadOS）和 ClashMi（Android）中接入 Tailscale 私有网络。

## iOS / iPadOS：Stash

### Stash：Tailscale 私有网络

Stash 一键安装地址：

```text
https://link.stash.ws/install-override/raw.githubusercontent.com/Owlbay/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride
```

Stash Raw 覆写地址：

```text
https://raw.githubusercontent.com/Owlbay/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride
```

使用方法：

1. 在 Safari 中打开一键安装地址；也可以在 Stash 的“覆写”页面通过 URL 添加 Raw 地址。
2. 在代理列表中找到 `Tailscale`，进入“Tailscale 认证”并完成登录。
3. 重新连接 Stash 后，即可通过设备的 Tailscale IP 或 MagicDNS 域名访问。

### Stash：完整服务检测面板

[点此一键导入 Stash 完整服务检测面板](https://link.stash.ws/install-override/raw.githubusercontent.com/Owlbay/tailscale-proxy-configs/main/ios/stash-collapsed-tiles.stoverride)

Stash Raw 覆写地址：

```text
https://raw.githubusercontent.com/Owlbay/tailscale-proxy-configs/main/ios/stash-collapsed-tiles.stoverride
```

使用方法：

1. 在 Safari 中打开一键安装地址；也可以在 Stash 的“覆写”页面通过 URL 添加 Raw 地址。
2. 启用后会添加 ChatGPT Web、ChatGPT App、YouTube、Netflix、Gemini、Claude 和 Grok 检测面板。
3. 该覆写只添加面板，不修改代理节点或分流规则，可与 Tailscale 覆写同时启用。

Gemini、Claude 和 Grok 项目检测官网连通性及 HTTP 状态，不代表账号登录、订阅或所有模型一定可用。

全部 7 个检测脚本均由本仓库托管，运行时不再依赖上游 jsDelivr。基础版本来自 [StashNetworks/misc](https://github.com/StashNetworks/misc/commit/badaceebc553bcfe07fb17e33dff466c6f94ffd4)。

## Android：ClashMi

覆写地址：

```text
https://raw.githubusercontent.com/BinaryCheater/tailscale-proxy-configs/main/android/clashmi-tailscale-override.js
```

使用方法：

1. 在 ClashMi 中进入“核心设置 → 覆写 → 通过 URL 添加”。
2. 填写上面的地址，类型选择 `js`，追加覆写选择“内置-覆写”。
3. 开启 TUN 的“覆写”和“启用”，重新连接后完成 Tailscale 登录。

Android 同一时间通常只能运行一个 VPN，请不要同时启用官方 Tailscale App 和 ClashMi。

覆写会把当前订阅的 `MATCH` 出口用作 Tailscale 的 `dialer-proxy`，不会另建上游代理组。兜底出口是直连、未定义，或可能绕回 Tailscale 时，脚本保留 Mihomo 的默认拨号方式。如果需要在校园网使用，可把脚本开头的 `preferredUpstream` 设为当前订阅里能独立联网的节点或代理组。该组当前应选中可用的代理节点。

覆写默认按 Tailscale 的 IPv4 和 IPv6 地址段分流。需要匹配本 tailnet 的 MagicDNS 域名时，可填写 `magicDnsSuffix`。公开覆写里不要填写 `auth-key`。

## 地址说明

`raw.githubusercontent.com` 是 GitHub 文件的原始内容地址，Stash 和 ClashMi 可以直接读取并更新配置。对应文件已经保存在本仓库中，不需要再复制一份。
