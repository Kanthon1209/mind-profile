# Backend (go-zero)

```bash
go run profile.go -f etc/api.yaml
```

- **SQLite**：`DataDir/mind-profile.db`（`DataDir` 见 `etc/api.yaml` 或 `MIND_PROFILE_DATA_DIR`）
- **种子数据**：`internal/svc/data/huangpi-lab.json`（仅当数据库为空时导入）