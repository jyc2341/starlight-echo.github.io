# 星屑回响 · Stardust Echo

一部短篇乙女向像素 Galgame。你是转入星汐学园的少女，在天文学社筹备流星观测祭的日子里，与三位少年相遇。你的每一个选择，都会改变故事的走向。

## 特性

- 三位可攻略男主：陆星野（冷酷天文社长）、江澈（阳光青梅竹马）、沈砚（神秘小提琴手）
- 11 个结局（3 True End、3 Good End、3 Normal End、友情 End、孤独 End）
- 一周校园日常共同线：社团初体验、便当、雨天共伞、图书馆音乐、观测祭前夜
- 好感度系统、选项分支、打字机对话、AUTO 自动播放
- 快速存读档、3 个存档槽、对话回顾、结局收藏
- 全部美术为 1000×1000 像素画，由代码绘制生成

## 本地运行

```bash
python -m http.server 8899
```

浏览器打开 http://localhost:8899

## 部署到 GitHub Pages（新仓库）

> 注意：这里使用的是**独立的新仓库**，不是 `用户名.github.io` 主页仓库。

### 方式一：GitHub 网页创建仓库

1. 打开 https://github.com/new
2. Repository name 填写 `starlight-echo`（可自改）
3. 选择 **Public**，**不要**勾选 README / .gitignore / License
4. 点击 Create repository
5. 在本地项目目录执行（把 `你的用户名` 换成自己的）：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/starlight-echo.git
git push -u origin main
```

6. 进入仓库页面 → **Settings** → **Pages** → Build and deployment
   - Source 选择 **Deploy from a branch**
   - Branch 选择 **main** / **/(root)**
   - 点击 Save
7. 等待几十秒后访问：`https://你的用户名.github.io/starlight-echo/`

### 方式二：使用 GitHub CLI（需先安装并登录 gh）

```bash
gh repo create starlight-echo --public --source=. --remote=origin --push
gh api -X PUT repos/你的用户名/starlight-echo/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

## 目录结构

```
starlight-echo/
├── index.html          # 游戏入口
├── style.css           # 界面样式
├── story.js            # 剧情脚本（209 个节点）
├── game.js             # 游戏引擎
├── assets/             # 1000×1000 像素美术（10 张 PNG）
└── art/                # 绘图源码（seedimage-draw 脚本）
```
