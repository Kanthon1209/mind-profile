package handler

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/store"
	"github.com/Kanthon1209/mind-profile/apps/backend/internal/svc"
	"github.com/Kanthon1209/mind-profile/apps/backend/internal/types"
	"github.com/zeromicro/go-zero/rest/httpx"
	"github.com/zeromicro/go-zero/rest/pathvar"
)

type customerListItem struct {
	ID           string `json:"id"`
	Name         string `json:"name"`
	HospitalName string `json:"hospitalName"`
	CreatedAt    string `json:"createdAt"`
	UpdatedAt    string `json:"updatedAt"`
}

type createCustomerRequest struct {
	ID           string `json:"id"`
	Name         string `json:"name"`
	HospitalName string `json:"hospitalName"`
}

type duplicateCustomerRequest struct {
	ID           string `json:"id"`
	Name         string `json:"name"`
	HospitalName string `json:"hospitalName"`
}

func listCustomersHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		items, err := ctx.Store.ListCustomers(r.Context())
		if err != nil {
			writeError(w, err)
			return
		}
		resp := make([]customerListItem, 0, len(items))
		for _, item := range items {
			resp = append(resp, customerListItem{
				ID:           item.ID,
				Name:         item.Name,
				HospitalName: item.HospitalName,
				CreatedAt:    item.CreatedAt.Format("2006-01-02 15:04:05"),
				UpdatedAt:    item.UpdatedAt.Format("2006-01-02 15:04:05"),
			})
		}
		httpx.OkJson(w, map[string]any{"customers": resp})
	}
}

func createCustomerHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req createCustomerRequest
		if err := decodeJSON(r, &req); err != nil {
			httpx.WriteJson(w, http.StatusBadRequest, map[string]string{"message": err.Error()})
			return
		}
		id := strings.TrimSpace(req.ID)
		if id == "" {
			httpx.WriteJson(w, http.StatusBadRequest, map[string]string{"message": "id is required"})
			return
		}
		profile := svc.BlankProfile(id, strings.TrimSpace(req.Name), strings.TrimSpace(req.HospitalName))
		save, err := ctx.Store.CreateCustomer(r.Context(), profile)
		if err != nil {
			writeError(w, err)
			return
		}
		httpx.OkJson(w, map[string]any{"profile": profile, "save": save})
	}
}

func duplicateCustomerHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		sourceID := pathvar.Vars(r)["id"]
		var req duplicateCustomerRequest
		if err := decodeJSON(r, &req); err != nil {
			httpx.WriteJson(w, http.StatusBadRequest, map[string]string{"message": err.Error()})
			return
		}
		profile, save, err := ctx.Store.DuplicateCustomer(r.Context(), sourceID, strings.TrimSpace(req.ID), strings.TrimSpace(req.Name), strings.TrimSpace(req.HospitalName))
		if err != nil {
			writeError(w, err)
			return
		}
		httpx.OkJson(w, map[string]any{"profile": profile, "save": save})
	}
}

func getCustomerProfileHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := pathvar.Vars(r)["id"]
		profile, err := ctx.Store.GetProfile(r.Context(), id)
		if err != nil {
			writeError(w, err)
			return
		}
		httpx.OkJson(w, profile)
	}
}

func updateCustomerProfileHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := pathvar.Vars(r)["id"]
		var profile types.CustomerProfileResponse
		if err := decodeJSON(r, &profile); err != nil {
			httpx.WriteJson(w, http.StatusBadRequest, map[string]string{"message": err.Error()})
			return
		}
		save, err := ctx.Store.UpdateProfile(r.Context(), id, profile)
		if err != nil {
			writeError(w, err)
			return
		}
		httpx.OkJson(w, map[string]any{"profile": profile, "save": save})
	}
}

func decodeJSON(r *http.Request, dst any) error {
	defer r.Body.Close()
	body, err := io.ReadAll(io.LimitReader(r.Body, 4<<20))
	if err != nil {
		return err
	}
	return json.Unmarshal(body, dst)
}

func writeError(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, store.ErrNotFound):
		httpx.WriteJson(w, http.StatusNotFound, map[string]string{"message": "not found"})
	case errors.Is(err, store.ErrConflict):
		httpx.WriteJson(w, http.StatusConflict, map[string]string{"message": "conflict"})
	case errors.Is(err, store.ErrInvalidID), errors.Is(err, store.ErrInvalidInput):
		httpx.WriteJson(w, http.StatusBadRequest, map[string]string{"message": err.Error()})
	default:
		httpx.WriteJson(w, http.StatusInternalServerError, map[string]string{"message": "internal error"})
	}
}