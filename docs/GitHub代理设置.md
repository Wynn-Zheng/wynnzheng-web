# Git 访问 GitHub 代理设置

国内直连 GitHub 常出现 `Failed to connect to github.com port 443` 或 `Connection was reset`。  
浏览器能开 GitHub、代理已开，但 `git push` 仍失败时，通常是 **Git 没有走系统代理**。

本机代理端口以软件为准（Clash 等）。当前常用示例：`127.0.0.1:7897`。

---

## 推荐：只给 GitHub 走代理（不影响 Gitee）

个站在 Gitee、官网在 GitHub 时，用这种方式，**不会影响**另一个项目的 `git push`。

### 开启

在 PowerShell 中执行（把 `7897` 改成你代理软件显示的端口）：

```powershell
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```

然后推送：

```powershell
cd D:\projects\wynnzheng-web
git push
```

推送前请确认：

1. 代理 / VPN 软件已打开  
2. 浏览器能打开 https://github.com  
3. 端口号与代理软件一致  

### 关闭

```powershell
git config --global --unset http.https://github.com.proxy
git config --global --unset https.https://github.com.proxy
```

---

## 备选：全局代理（所有 Git 仓库都走）

会影响本机所有仓库，包括 Gitee 上的 `nashida-space`，一般不推荐。

### 开启

```powershell
git config --global http.proxy http://127.0.0.1:7897
git config --global https.proxy http://127.0.0.1:7897
```

### 关闭

```powershell
git config --global --unset http.proxy
git config --global --unset https.proxy
```

若两种都设过，关闭时两套命令都执行一遍更干净。

---

## 怎么查当前端口

### 方法一：看代理软件

Clash / 同类软件 → 设置 / 端口，常见：

| 端口 | 说明 |
|------|------|
| 7890 / 7897 | HTTP 混合端口（Git 常用这个） |
| 7891 | 有的软件 SOCKS 端口 |

Git 这里用 **HTTP 代理** 即可：`http://127.0.0.1:端口`

### 方法二：查 Windows 系统代理

PowerShell：

```powershell
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer
```

若 `ProxyEnable=1` 且 `ProxyServer=127.0.0.1:7897`，端口就是 `7897`。

---

## 怎么确认 Git 代理是否已设置

```powershell
git config --global --get http.https://github.com.proxy
git config --global --get https.https://github.com.proxy
git config --global --get http.proxy
git config --global --get https.proxy
```

有输出 = 已设置；无输出 = 未设置或已关闭。

---

## 常见问题

### 1. 浏览器能开 GitHub，`git push` 仍失败

给 Git 单独设代理（见上文「只给 GitHub 走代理」）。

### 2. 设了代理仍 `Could not connect`

- 代理软件是否在运行  
- 端口是否写对  
- 代理是否允许「系统代理 / 允许局域网」  
- 再试一次：`git push`

### 3. Gitee 推送变慢或失败

若用了**全局代理**，先关闭全局，改用「只给 GitHub 走代理」。

### 4. 提交成功了但没到 GitHub

`日常提交.bat` 会先本地 `commit` 再 `push`。  
若只报 push 网络错误，本地已有提交，网络通了再执行：

```powershell
cd D:\projects\wynnzheng-web
git push
```

不必重复改代码。

### 5. 不想用全局配置，只给本仓库设代理

在项目目录执行（去掉 `--global`）：

```powershell
cd D:\projects\wynnzheng-web
git config http.https://github.com.proxy http://127.0.0.1:7897
git config https.https://github.com.proxy http://127.0.0.1:7897
```

关闭：

```powershell
cd D:\projects\wynnzheng-web
git config --unset http.https://github.com.proxy
git config --unset https.https://github.com.proxy
```

---

## 与本仓库脚本的关系

| 操作 | 说明 |
|------|------|
| `scripts/日常提交.bat` | 自动 commit + push；push 时同样需要能访问 GitHub |
| 代理未开 | 可能 commit 成功、push 失败 |
| 推荐配置 | 仅 `github.com` 走代理，端口与 Clash 等一致 |

---

*整理日期：2026-08-26 · 端口示例 7897，请按本机实际修改*
