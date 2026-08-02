# Tailscale Proxy Configs

用于在 Stash（iOS / iPadOS）和 ClashMi（Android）中接入 Tailscale 私有网络。

## iOS / iPadOS：Stash

Stash 一键安装地址：

```text
https://link.stash.ws/install-override/raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride
```

Stash Raw 覆写地址：

```text
https://raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride
```

使用方法：

1. 在 Safari 中打开一键安装地址；也可以在 Stash 的“覆写”页面通过 URL 添加 Raw 地址。
2. 在代理列表中找到 `Tailscale`，进入“Tailscale 认证”并完成登录。
3. 重新连接 Stash 后，即可通过设备的 Tailscale IP 或 MagicDNS 域名访问。

## Android：ClashMi

覆写地址：

```text
https://raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/android/clashmi-tailscale-override.js
```

使用方法：

1. 在 ClashMi 中进入“核心设置 → 覆写 → 通过 URL 添加”。
2. 填写上面的地址，类型选择 `js`，追加覆写选择“内置-覆写”。
3. 开启 TUN 的“覆写”和“启用”，重新连接后完成 Tailscale 登录。

Android 同一时间通常只能运行一个 VPN，请不要同时启用官方 Tailscale App 和 ClashMi。

## 地址说明

`raw.githubusercontent.com` 是 GitHub 文件的原始内容地址，Stash 和 ClashMi 可以直接读取并更新配置。对应文件已经保存在本仓库中，不需要再复制一份。
