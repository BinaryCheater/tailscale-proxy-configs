# Tailscale Proxy Configs

在 Stash（iOS/iPadOS）与 ClashMi（Android）中同时使用机场代理和 Tailscale Tailnet。

当前 Tailnet：

- MagicDNS 后缀：`tailbec438.ts.net`
- Mac：`macbook-pro.tailbec438.ts.net`
- Tailnet IPv4：`100.64.0.0/10`
- Tailnet IPv6：`fd7a:115c:a1e0::/48`

仓库不保存 Tailscale `auth-key`、机场订阅地址或其他密钥。

## 直接导入地址

### iOS / iPadOS：Stash

```text
https://raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride
```

[点此一键安装到 Stash](https://link.stash.ws/install-override/raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride)

### Android：ClashMi

```text
https://raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/android/clashmi-tailscale-override.js
```

在 ClashMi 中通过 URL 添加，并将类型设为 `js`、追加覆写设为`内置-覆写`。

## iOS / iPadOS：Stash

覆写文件：[`ios/stash-tailscale.stoverride`](ios/stash-tailscale.stoverride)

一键安装：

<https://link.stash.ws/install-override/raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride>

也可以在 Stash 的“覆写”页面使用下面的远程 URL：

```text
https://raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/ios/stash-tailscale.stoverride
```

安装并启用后，在 Stash 代理列表找到 `Tailscale`，打开节点菜单进入“Tailscale 认证”，完成一次交互登录。

测试地址：

```text
http://macbook-pro.tailbec438.ts.net:8000
```

## Android：ClashMi

自定义 JS 覆写：[`android/clashmi-tailscale-override.js`](android/clashmi-tailscale-override.js)

在 ClashMi 中进入“核心设置 → 覆写 → 通过 URL 添加”，填写：

```text
https://raw.githubusercontent.com/yovinchen/tailscale-proxy-configs/main/android/clashmi-tailscale-override.js
```

然后设置：

- 类型：`js`
- 追加覆写：`内置-覆写`
- 核心设置 → TUN：开启“覆写”和“启用”

重新连接后访问测试地址触发 Tailscale。第一次可能需要在 ClashMi 日志中打开 Tailscale 登录链接并完成认证。

Android 同一时间通常只能运行一个 VPN，不要同时启用官方 Tailscale App 与 ClashMi。

## 导出与备份

- 下载 ZIP：<https://github.com/yovinchen/tailscale-proxy-configs/archive/refs/heads/main.zip>
- Git 克隆：`git clone https://github.com/yovinchen/tailscale-proxy-configs.git`
- 单文件导出：打开对应文件后点击 `Raw`
- 修改记录：GitHub 的 Commits 页面会保留每次版本变化

## 家庭局域网子网

当前没有加入 `192.168.0.0/24`。必须先让 Mac 或 NAS 正确发布并在 Tailscale 后台批准该子网路由，再分别加入规则；否则规则存在也无法访问家庭局域网设备。

## 安全说明

- 不要提交 `auth-key`、机场订阅 URL、Token 或密码。
- 如果曾误提交密钥，仅删除文件不够；需要立即撤销密钥，并清理 Git 历史。
- Tailnet ACL 仍然决定设备之间最终是否允许通信。
