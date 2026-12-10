# mind-profile

客户画像（Customer Profile）：六维幻灯片式 Web 展示，支持在线编辑、保存与多客户历史记录（SQLite）。

## 架构

- `apps/frontend` — Next.js (App Router) + TypeScript + Tailwind + shadcn 风格组件
- `apps/backend` — go-zero REST API + SQLite（每位客户一条画像记录，更新为就地覆盖，无单客户版本时间线）

## 数据目录（部署必读）

SQLite 文件路径：`$DataDir/mind-profile.db`

- 配置：`apps/backend/etc/api.yaml` 中 `DataDir`（默认 `./data`）
- 环境变量：`MIND_PROFILE_DATA_DIR` 可覆盖（推荐在生产将**可写卷**挂载到该目录；代码库内 `data/` 仅用于本地）

首次启动会在空库时自动写入样本客户 `huangpi-lab`（黄陂区人民医院检验科）。

## 本地运行

```bash
# 终端 1 — 后端
cd apps/backend
go run profile.go -f etc/api.yaml

# 终端 2 — 前端
cd apps/frontend
export BACKEND_URL=http://127.0.0.1:8888
npm run dev
```

打开 http://localhost:3000 →「编辑样本客户」或客户历史列表 → 保存后「预览画像」查看六页更新。

## 构建与测试

```bash
cd apps/backend && go test ./... && go build -o bin/profile-api .
cd apps/frontend && npm run build
```

## API（节选）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/v1/customers` | 已保存客户列表（历史记录） |
| POST | `/api/v1/customers` | 新建客户（模板副本） |
| POST | `/api/v1/customers/:id/duplicate` | 复制已有客户为新 ID |
| GET | `/api/v1/customers/:id/profile` | 当前画像 JSON |
| PUT | `/api/v1/customers/:id/profile` | 保存编辑（覆盖当前记录） |

**说明**：PPT 导出为独立功能（issue #4），不在本分支实现。