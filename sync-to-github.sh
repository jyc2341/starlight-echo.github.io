#!/usr/bin/env bash
# 一键把本地最新版推送到 GitHub Pages 仓库
# 用法：
#   1) 在 https://github.com/settings/tokens 生成一个 Personal Access Token
#      （勾选 repo 权限）
#   2) 在终端运行： GITHUB_TOKEN=你的token bash sync-to-github.sh
#   3) 等待推送完成，访问 https://jyc2341.github.io/starlight-echo.github.io/

set -e
cd "$(dirname "$0")"

: "${GITHUB_TOKEN:?请先设置 GITHUB_TOKEN 环境变量，例如：GITHUB_TOKEN=xxx bash sync-to-github.sh}"

echo "→ 配置远程仓库..."
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:${GITHUB_TOKEN}@github.com/jyc2341/starlight-echo.github.io.git"

echo "→ 推送最新代码..."
git push -u origin HEAD:main --force

echo "✔ 完成！"
echo "  仓库：https://github.com/jyc2341/starlight-echo.github.io"
echo "  站点：https://jyc2341.github.io/starlight-echo.github.io/"
echo "  若 Pages 未开启：仓库 Settings → Pages → Source 选 main / (root) → Save"
