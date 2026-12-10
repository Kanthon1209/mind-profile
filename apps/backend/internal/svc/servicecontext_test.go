package svc

import (
	"testing"
)

func TestNewServiceContextLoadsProfile(t *testing.T) {
	ctx := NewServiceContext()
	profile, ok := ctx.Profiles["huangpi-lab"]
	if !ok {
		t.Fatal("expected huangpi-lab profile")
	}
	if profile.Dimensions.Overview.Title != "黄陂区人民医院检验科简介" {
		t.Fatalf("unexpected title: %s", profile.Dimensions.Overview.Title)
	}
	if len(profile.Dimensions.Business.Volume.Items) != 4 {
		t.Fatalf("expected 4 volume items")
	}
}