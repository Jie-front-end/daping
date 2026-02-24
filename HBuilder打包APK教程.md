# HBuilder X 打包 APK 教程（零基础版）

> 本教程将指导你把 Vue 前端项目打包成可安装到 Android 手机的 `.apk` 文件。

---

## 前置条件

- 已安装 Node.js（见《前端项目启动教程.md》）
- 电脑能正常运行 `npm run dev`
- 注册一个 **DCloud 账号**（打包必须，免费）：https://account.dcloud.net.cn/register

---

## 第一步：构建 Vue 项目（生成静态文件）

打开命令窗口，进入项目目录，执行：

```
npm run build
```

等待完成后，项目目录下会生成一个 `dist` 文件夹，内容如下：

```
dist\
  ├── assets\        ← JS、CSS、图片等资源
  └── index.html     ← 入口页面
```

> ⚠️ 每次修改了代码，都需要重新执行 `npm run build` 再打包。

---

## 第二步：下载安装 HBuilder X

1. 浏览器访问：https://www.dcloud.io/hbuilderx.html
2. 点击 **"下载HBuilderX"** → 选择 **Windows（标准版）**
3. 下载完成后解压，双击 `HBuilderX.exe` 运行（无需安装，解压即用）

---

## 第三步：登录 DCloud 账号

1. 打开 HBuilder X
2. 顶部菜单 → **帮助** → **登录**
3. 输入你在第一步注册的 DCloud 账号密码，登录

> 不登录无法使用云端打包功能。

---

## 第四步：新建 5+ App 项目

1. 顶部菜单 → **文件** → **新建** → **项目**
2. 在弹出窗口中选择 **"5+ App（离线打包）"**
3. 填写信息：
   - 项目名称：`daping`（随意填）
   - 存放位置：选一个方便找到的目录，例如 `D:\hbuilder-projects`
   - 模板：选 **"空模板"**
4. 点击 **创建**

---

## 第五步：导入 dist 文件内容

1. 在 HBuilder X 左侧项目管理器中，找到刚创建的 `daping` 项目
2. 展开项目，找到 `www` 文件夹（这是 App 的网页根目录）
3. 打开文件资源管理器，进入 Vue 项目的 `dist` 文件夹
4. **全选** dist 文件夹里的所有内容（`assets` 文件夹 + `index.html`）
5. **复制**，然后粘贴到 HBuilder X 项目的 `www` 文件夹中

复制后 `www` 文件夹结构应为：
```
www\
  ├── assets\
  └── index.html
```

---

## 第六步：配置 manifest.json

manifest.json 是 App 的配置文件，相当于 App 的"身份证"。

在 HBuilder X 中双击打开 `manifest.json`，切换到 **"可视化视图"**，填写以下内容：

### 基础配置
| 字段 | 填写内容 |
|---|---|
| 应用名称 | 智慧光伏金融服务平台 |
| 应用版本名称 | 1.0.0 |
| 入口页面 | index.html |

### App 图标
点击"App图标配置" → 上传一张 **1024×1024 px** 的图标图片，HBuilder 会自动生成各尺寸。

### App 启动界面
点击"App启动界面配置" → 上传启动图，或选择"等待首页加载完毕"。

### 屏幕方向（重要！）
点击 **"App常用其它设置"** → 屏幕方向选择 **"横屏"（landscape）**

> 因为本项目是大屏可视化，横屏显示效果更好。

### 切换到"源码视图"，确认关键配置

点击右上角 **"源码视图"**，检查或添加以下配置：

```json
{
  "id": "填入你的AppID（DCloud后台获取）",
  "name": "智慧光伏金融服务平台",
  "version": {
    "name": "1.0.0",
    "code": "100"
  },
  "app-plus": {
    "orientation": ["landscape-primary"],
    "screenOrientation": ["landscape-primary"],
    "webView": {
      "allowFileAccess": true,
      "allowFileAccessFromFileURLs": true
    },
    "distribute": {
      "android": {
        "minSdkVersion": 21,
        "targetSdkVersion": 30
      }
    }
  }
}
```

---

## 第七步：获取 AppID

1. 浏览器访问：https://dev.dcloud.net.cn
2. 登录 DCloud 账号
3. 点击 **"我的应用"** → **"创建应用"**
4. 填写应用名称，创建后会得到一个 `AppID`（格式如 `__UNI__XXXXXXX`）
5. 复制 AppID，粘贴到 manifest.json 的 `"id"` 字段中

---

## 第八步：云端打包 APK

1. 在 HBuilder X 中，确保当前打开的是 `daping` 项目
2. 顶部菜单 → **发行** → **原生App-云端打包**
3. 在弹出窗口中选择 **"Android"**
4. 证书选择：
   - 演示用途：勾选 **"使用公共测试证书"**（免费，无需自己生成证书）
   - 正式发布：需要自己生成或购买签名证书
5. 点击 **"打包"**

等待 3~10 分钟，HBuilder X 底部状态栏会显示进度。

打包完成后，底部会出现一条消息：
```
[HBuilder X] 云端打包成功，点击下载
```

点击下载，得到 `.apk` 文件。

---

## 第九步：安装 APK 到手机

**方法 A：手机直接下载安装**
- HBuilder X 打包完成后提供下载链接，用手机浏览器打开该链接直接下载安装

**方法 B：通过数据线传输**
1. 用 USB 数据线连接手机和电脑
2. 手机选择"文件传输"模式
3. 把 `.apk` 文件复制到手机存储
4. 在手机文件管理器中找到该 `.apk`，点击安装

> ⚠️ 安装时手机会提示"未知来源应用"，需要在手机设置中允许安装来源未知的应用：
> **设置 → 安全 → 允许安装未知应用**（不同手机品牌路径略有不同）

---

## 常见问题

| 问题 | 解决办法 |
|---|---|
| 打包失败提示"未登录" | 检查 DCloud 账号是否登录 |
| 打包失败提示"AppID错误" | 检查 manifest.json 中的 id 字段是否填写正确 |
| App打开后白屏 | 检查 www 文件夹中是否有 index.html；检查 assets 路径是否正确 |
| App界面太小 | 手机双指放大，或在 manifest.json 中调整 webView 缩放设置 |
| 安装时提示"解析包时出错" | 重新打包，或检查手机 Android 版本是否 ≥ 5.0 |
| 打包排队等待很久 | DCloud 云端打包有免费次数限制，高峰期需排队，可稍后重试 |

---

## 完整流程回顾

```
第1步  npm run build          → 生成 dist 文件夹
第2步  下载安装 HBuilder X
第3步  登录 DCloud 账号
第4步  新建 5+ App 项目
第5步  把 dist 内容复制到 www 文件夹
第6步  配置 manifest.json（名称、方向、AppID）
第7步  云端打包 → 下载 .apk
第8步  安装到手机
```

---

## 修改代码后重新打包

每次修改了前端代码，需要：

```
1. npm run build          （重新构建）
2. 重新复制 dist 内容到 www 文件夹（覆盖旧文件）
3. 在 HBuilder X 中重新云端打包
```
