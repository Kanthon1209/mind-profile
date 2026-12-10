# mind-profile

客户画像（Customer Profile）演示：将医院检验科 PPT 客户简介复现为可切换维度的 Web 应用。

## 架构

- `apps/frontend` — Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui 风格组件
- `apps/backend` — go-zero REST API，内存/嵌入 JSON 提供样本数据（无数据库）

## 本地运行

### 1. 启动后端（端口 8888）

```bash
cd apps/backend
go run profile.go -f etc/api.yaml
```

验证：

```bash
curl http://127.0.0.1:8888/api/v1/customers/huangpi-lab/profile
```

### 2. 启动前端（端口 3000）

另开终端：

```bash
cd apps/frontend
export BACKEND_URL=http://127.0.0.1:8888
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)，进入「黄陂区人民医院检验科」查看 6 个维度页面。支持顶部 Tab、左右箭头按钮与键盘 ← → 切换。

## 构建与测试

```bash
# 后端
cd apps/backend && go test ./... && go build -o bin/profile-api .

# 前端
cd apps/frontend && npm run build
```

## API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/v1/customers` | 客户列表 |
| GET | `/api/v1/customers/:id/profile` | 指定客户的 6 维度结构化画像 |

样本客户 ID：`huangpi-lab`

## 6 个维度

1. 客户概览
2. 关键人员与职责分工
3. 业务体量、开展项目与竞争格局
4. 迈瑞设备现状
5. MT8000 高峰期 TAT 问题处理与扩容进展
6. 客户经理李超华画像

文案来源：附带的 `deck.pptx` / PDF，由后端 JSON 结构化存储，便于后续按维度落库。