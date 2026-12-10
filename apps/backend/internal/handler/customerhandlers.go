package handler

import (
	"net/http"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/svc"
	"github.com/zeromicro/go-zero/rest/httpx"
	"github.com/zeromicro/go-zero/rest/pathvar"
)

type customerListItem struct {
	ID           string `json:"id"`
	Name         string `json:"name"`
	HospitalName string `json:"hospitalName"`
}

func listCustomersHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		items := make([]customerListItem, 0, len(ctx.Profiles))
		for _, profile := range ctx.Profiles {
			items = append(items, customerListItem{
				ID:           profile.ID,
				Name:         profile.Name,
				HospitalName: profile.HospitalName,
			})
		}
		httpx.OkJson(w, map[string]any{"customers": items})
	}
}

func getCustomerProfileHandler(ctx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := pathvar.Vars(r)["id"]
		profile, ok := ctx.Profiles[id]
		if !ok {
			httpx.WriteJson(w, http.StatusNotFound, map[string]string{"message": "customer not found"})
			return
		}
		httpx.OkJson(w, profile)
	}
}