package store

import (
	"context"
	"path/filepath"
	"testing"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/types"
)

func openTestStore(t *testing.T) *Store {
	t.Helper()
	dir := filepath.Join(t.TempDir(), "data")
	st, err := Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	return st
}

func sampleProfile(id string) types.CustomerProfileResponse {
	return types.CustomerProfileResponse{
		ID:           id,
		Name:         "样本检验科",
		HospitalName: "样本人民医院",
		Dimensions: types.Dimensions{
			Overview: types.OverviewDimension{
				Title:    "简介",
				Subtitle: "副标题",
				Date:     "2026.01.01",
			},
		},
	}
}

func TestCreateUpdateListDuplicate(t *testing.T) {
	ctx := context.Background()
	st := openTestStore(t)
	seed := sampleProfile("huangpi-lab")
	seed.Name = "黄陂区人民医院检验科"
	seed.HospitalName = "黄陂区人民医院"
	if err := st.SeedIfEmpty(seed); err != nil {
		t.Fatal(err)
	}

	blank := sampleProfile("demo-lab")
	if _, err := st.CreateCustomer(ctx, blank); err != nil {
		t.Fatalf("create: %v", err)
	}

	list, err := st.ListCustomers(ctx)
	if err != nil || len(list) != 2 {
		t.Fatalf("list: len=%d err=%v", len(list), err)
	}

	dupProfile, _, err := st.DuplicateCustomer(ctx, "huangpi-lab", "huangpi-copy", "", "")
	if err != nil {
		t.Fatalf("duplicate: %v", err)
	}
	if dupProfile.ID != "huangpi-copy" {
		t.Fatalf("unexpected duplicate id %s", dupProfile.ID)
	}

	profile, err := st.GetProfile(ctx, "demo-lab")
	if err != nil {
		t.Fatal(err)
	}
	profile.Dimensions.Overview.Subtitle = "更新后的副标题"
	if save, err := st.UpdateProfile(ctx, "demo-lab", profile); err != nil {
		t.Fatalf("update: %v", err)
	} else if save.UpdatedAt.IsZero() {
		t.Fatal("expected updatedAt")
	}

	updated, err := st.GetProfile(ctx, "demo-lab")
	if err != nil {
		t.Fatal(err)
	}
	if updated.Dimensions.Overview.Subtitle != "更新后的副标题" {
		t.Fatal("update did not persist")
	}

	listAfter, err := st.ListCustomers(ctx)
	if err != nil || len(listAfter) != 3 {
		t.Fatalf("expected 3 saved portraits, got %d", len(listAfter))
	}
}

func TestUpdatePersistsInlineTextFields(t *testing.T) {
	ctx := context.Background()
	st := openTestStore(t)
	profile := sampleProfile("inline-lab")
	profile.Dimensions.Business.Labels.VolumeTitle = "年度体量（已改）"
	profile.Dimensions.Business.Labels.FocusLabel = "竞争焦点"
	profile.Dimensions.Equipment.Labels.StatusTitle = "状态提示"
	profile.Dimensions.Equipment.Locations = []types.LocationStat{{
		Name:   "新院区二楼",
		Count:  20,
		Suffix: "台",
	}}
	profile.Dimensions.TAT.Labels.ProblemTitle = "当前问题"
	profile.Dimensions.Personnel.Director.Headline = "负责科室整体方案与发展方针制定"
	if _, err := st.CreateCustomer(ctx, profile); err != nil {
		t.Fatal(err)
	}

	profile.Dimensions.Personnel.Director.Headline = "负责科室方案（已改）"
	profile.Dimensions.Equipment.Title = "迈瑞设备现状（已改）"
	profile.Dimensions.Business.Labels.VolumeTitle = "年度业务（已改）"
	profile.Dimensions.Equipment.Locations[0].Suffix = "套"
	if _, err := st.UpdateProfile(ctx, profile.ID, profile); err != nil {
		t.Fatal(err)
	}

	got, err := st.GetProfile(ctx, profile.ID)
	if err != nil {
		t.Fatal(err)
	}
	if got.Dimensions.Personnel.Director.Headline != "负责科室方案（已改）" {
		t.Fatalf("headline not persisted: %q", got.Dimensions.Personnel.Director.Headline)
	}
	if got.Dimensions.Equipment.Title != "迈瑞设备现状（已改）" {
		t.Fatalf("equipment title not persisted: %q", got.Dimensions.Equipment.Title)
	}
	if got.Dimensions.Business.Labels.VolumeTitle != "年度业务（已改）" {
		t.Fatalf("section label not persisted: %q", got.Dimensions.Business.Labels.VolumeTitle)
	}
	if len(got.Dimensions.Equipment.Locations) != 1 || got.Dimensions.Equipment.Locations[0].Suffix != "套" {
		t.Fatalf("location suffix not persisted: %+v", got.Dimensions.Equipment.Locations)
	}
	if got.HospitalName != profile.HospitalName || got.Name != profile.Name {
		t.Fatal("existing identity fields were lost")
	}
}
