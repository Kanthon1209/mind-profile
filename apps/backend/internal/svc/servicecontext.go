package svc

import (
	"os"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/config"
	"github.com/Kanthon1209/mind-profile/apps/backend/internal/store"
)

type ServiceContext struct {
	Config *config.Config
	Store  *store.Store
}

func NewServiceContext(c *config.Config) *ServiceContext {
	dataDir := c.DataDir
	if env := os.Getenv("MIND_PROFILE_DATA_DIR"); env != "" {
		dataDir = env
	}
	st, err := store.Open(dataDir)
	if err != nil {
		panic(err)
	}
	if err := st.SeedIfEmpty(SeedProfile()); err != nil {
		panic(err)
	}
	return &ServiceContext{Config: c, Store: st}
}