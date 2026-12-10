package svc

import (
	_ "embed"
	"encoding/json"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/types"
)

//go:embed data/huangpi-lab.json
var profileJSON []byte

func SeedProfile() types.CustomerProfileResponse {
	var profile types.CustomerProfileResponse
	if err := json.Unmarshal(profileJSON, &profile); err != nil {
		panic(err)
	}
	return profile
}

func BlankProfile(id, name, hospitalName string) types.CustomerProfileResponse {
	seed := SeedProfile()
	seed.ID = id
	seed.Name = name
	seed.HospitalName = hospitalName
	seed.Dimensions.Overview.Title = name + "简介"
	seed.Dimensions.Personnel.Title = "检验科关键人员与职责分工"
	seed.Dimensions.Business.Title = "检验业务体量、开展项目与竞争格局一页总览"
	seed.Dimensions.Equipment.Title = "迈瑞设备现状一页总览"
	seed.Dimensions.TAT.Title = "MT8000高峰期TAT问题处理与扩容进展"
	return seed
}