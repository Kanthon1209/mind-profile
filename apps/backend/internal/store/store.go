package store

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/types"
	_ "modernc.org/sqlite"
)

var (
	ErrNotFound     = errors.New("not found")
	ErrConflict     = errors.New("conflict")
	ErrInvalidID    = errors.New("invalid id")
	ErrInvalidInput = errors.New("invalid input")
)

type CustomerSummary struct {
	ID           string    `json:"id"`
	Name         string    `json:"name"`
	HospitalName string    `json:"hospitalName"`
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
}

type SaveResult struct {
	UpdatedAt time.Time `json:"updatedAt"`
}

type Store struct {
	db      *sql.DB
	dbPath  string
	dataDir string
}

func Open(dataDir string) (*Store, error) {
	if dataDir == "" {
		dataDir = "./data"
	}
	if err := os.MkdirAll(dataDir, 0o755); err != nil {
		return nil, fmt.Errorf("create data dir: %w", err)
	}
	dbPath := filepath.Join(dataDir, "mind-profile.db")
	dsn := fmt.Sprintf("file:%s?_pragma=busy_timeout(5000)&_pragma=journal_mode(WAL)", dbPath)
	db, err := sql.Open("sqlite", dsn)
	if err != nil {
		return nil, err
	}
	if _, err := db.Exec(schemaSQL); err != nil {
		_ = db.Close()
		return nil, err
	}
	return &Store{db: db, dbPath: dbPath, dataDir: dataDir}, nil
}

func (s *Store) Close() error {
	return s.db.Close()
}

func (s *Store) DBPath() string  { return s.dbPath }
func (s *Store) DataDir() string { return s.dataDir }

func (s *Store) SeedIfEmpty(seed types.CustomerProfileResponse) error {
	count, err := s.customerCount()
	if err != nil {
		return err
	}
	if count > 0 {
		return nil
	}
	_, err = s.insertCustomer(context.Background(), seed)
	return err
}

func (s *Store) customerCount() (int, error) {
	var n int
	err := s.db.QueryRow(`SELECT COUNT(*) FROM customers`).Scan(&n)
	return n, err
}

func (s *Store) ListCustomers(ctx context.Context) ([]CustomerSummary, error) {
	rows, err := s.db.QueryContext(ctx, `
		SELECT id, name, hospital_name, created_at, updated_at
		FROM customers
		ORDER BY updated_at DESC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := []CustomerSummary{}
	for rows.Next() {
		var item CustomerSummary
		var created, updated string
		if err := rows.Scan(&item.ID, &item.Name, &item.HospitalName, &created, &updated); err != nil {
			return nil, err
		}
		item.CreatedAt, err = time.Parse(time.RFC3339Nano, created)
		if err != nil {
			return nil, err
		}
		item.UpdatedAt, err = time.Parse(time.RFC3339Nano, updated)
		if err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, rows.Err()
}

func (s *Store) GetProfile(ctx context.Context, customerID string) (types.CustomerProfileResponse, error) {
	var jsonPayload string
	err := s.db.QueryRowContext(ctx, `SELECT profile_json FROM customers WHERE id = ?`, customerID).Scan(&jsonPayload)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return types.CustomerProfileResponse{}, ErrNotFound
		}
		return types.CustomerProfileResponse{}, err
	}
	var profile types.CustomerProfileResponse
	if err := json.Unmarshal([]byte(jsonPayload), &profile); err != nil {
		return types.CustomerProfileResponse{}, err
	}
	profile.Dimensions.TAT.SyncProblems()
	return profile, nil
}

func (s *Store) CreateCustomer(ctx context.Context, profile types.CustomerProfileResponse) (SaveResult, error) {
	if err := validateID(profile.ID); err != nil {
		return SaveResult{}, err
	}
	if strings.TrimSpace(profile.Name) == "" || strings.TrimSpace(profile.HospitalName) == "" {
		return SaveResult{}, ErrInvalidInput
	}
	exists, err := s.customerExists(ctx, profile.ID)
	if err != nil {
		return SaveResult{}, err
	}
	if exists {
		return SaveResult{}, ErrConflict
	}
	return s.insertCustomer(ctx, profile)
}

func (s *Store) DuplicateCustomer(ctx context.Context, sourceID, newID, name, hospitalName string) (types.CustomerProfileResponse, SaveResult, error) {
	if err := validateID(newID); err != nil {
		return types.CustomerProfileResponse{}, SaveResult{}, err
	}
	src, err := s.GetProfile(ctx, sourceID)
	if err != nil {
		return types.CustomerProfileResponse{}, SaveResult{}, err
	}
	exists, err := s.customerExists(ctx, newID)
	if err != nil {
		return types.CustomerProfileResponse{}, SaveResult{}, err
	}
	if exists {
		return types.CustomerProfileResponse{}, SaveResult{}, ErrConflict
	}
	src.ID = newID
	if strings.TrimSpace(name) != "" {
		src.Name = strings.TrimSpace(name)
	} else {
		src.Name = src.Name + "（副本）"
	}
	if strings.TrimSpace(hospitalName) != "" {
		src.HospitalName = strings.TrimSpace(hospitalName)
	} else {
		src.HospitalName = src.HospitalName + "（副本）"
	}
	save, err := s.insertCustomer(ctx, src)
	return src, save, err
}

func (s *Store) UpdateProfile(ctx context.Context, customerID string, profile types.CustomerProfileResponse) (SaveResult, error) {
	if customerID != profile.ID {
		return SaveResult{}, ErrInvalidInput
	}
	if strings.TrimSpace(profile.Name) == "" || strings.TrimSpace(profile.HospitalName) == "" {
		return SaveResult{}, ErrInvalidInput
	}
	exists, err := s.customerExists(ctx, customerID)
	if err != nil {
		return SaveResult{}, err
	}
	if !exists {
		return SaveResult{}, ErrNotFound
	}
	profile.Dimensions.TAT.SyncProblems()
	now := time.Now().UTC()
	payload, err := json.Marshal(profile)
	if err != nil {
		return SaveResult{}, err
	}
	nowStr := now.Format(time.RFC3339Nano)
	res, err := s.db.ExecContext(ctx, `
		UPDATE customers
		SET name = ?, hospital_name = ?, profile_json = ?, updated_at = ?
		WHERE id = ?`,
		profile.Name, profile.HospitalName, string(payload), nowStr, customerID)
	if err != nil {
		return SaveResult{}, err
	}
	n, _ := res.RowsAffected()
	if n == 0 {
		return SaveResult{}, ErrNotFound
	}
	return SaveResult{UpdatedAt: now}, nil
}

func (s *Store) insertCustomer(ctx context.Context, profile types.CustomerProfileResponse) (SaveResult, error) {
	profile.Dimensions.TAT.SyncProblems()
	now := time.Now().UTC()
	payload, err := json.Marshal(profile)
	if err != nil {
		return SaveResult{}, err
	}
	nowStr := now.Format(time.RFC3339Nano)
	_, err = s.db.ExecContext(ctx, `
		INSERT INTO customers (id, name, hospital_name, profile_json, created_at, updated_at)
		VALUES (?, ?, ?, ?, ?, ?)`,
		profile.ID, profile.Name, profile.HospitalName, string(payload), nowStr, nowStr)
	if err != nil {
		return SaveResult{}, err
	}
	return SaveResult{UpdatedAt: now}, nil
}

func (s *Store) customerExists(ctx context.Context, id string) (bool, error) {
	var n int
	err := s.db.QueryRowContext(ctx, `SELECT COUNT(*) FROM customers WHERE id = ?`, id).Scan(&n)
	return n > 0, err
}

func validateID(id string) error {
	id = strings.TrimSpace(id)
	if id == "" {
		return ErrInvalidID
	}
	for _, r := range id {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' {
			continue
		}
		return ErrInvalidID
	}
	return nil
}