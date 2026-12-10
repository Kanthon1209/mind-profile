package svc

import (
	_ "embed"
	"encoding/json"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/types"
)

//go:embed data/huangpi-lab.json
var profileJSON []byte

type ServiceContext struct {
	Profiles map[string]types.CustomerProfileResponse
}

func NewServiceContext() *ServiceContext {
	var profile types.CustomerProfileResponse
	if err := json.Unmarshal(profileJSON, &profile); err != nil {
		panic(err)
	}
	return &ServiceContext{
		Profiles: map[string]types.CustomerProfileResponse{
			profile.ID: profile,
		},
	}
}