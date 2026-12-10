package config

import "github.com/zeromicro/go-zero/rest"

type Config struct {
	rest.RestConf
	// DataDir is the writable directory for SQLite (mount as a volume in deployment).
	DataDir string `json:",default=./data"`
}