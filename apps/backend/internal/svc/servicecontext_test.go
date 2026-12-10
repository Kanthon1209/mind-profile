package svc

import (
	"context"
	"os"
	"path/filepath"
	"testing"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/config"
)

func TestNewServiceContextSeedsSampleCustomer(t *testing.T) {
	dir := filepath.Join(t.TempDir(), "data")
	c := &config.Config{DataDir: dir}
	ctx := NewServiceContext(c)
	t.Cleanup(func() { _ = ctx.Store.Close() })

	customers, err := ctx.Store.ListCustomers(context.Background())
	if err != nil {
		t.Fatal(err)
	}
	if len(customers) != 1 || customers[0].ID != "huangpi-lab" {
		t.Fatalf("unexpected seed: %+v", customers)
	}
	if _, err := os.Stat(ctx.Store.DBPath()); err != nil {
		t.Fatalf("db missing: %v", err)
	}
}