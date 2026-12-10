package handler

import (
	"net/http"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/svc"
	"github.com/zeromicro/go-zero/rest"
)

func RegisterHandlers(server *rest.Server, ctx *svc.ServiceContext) {
	server.AddRoutes([]rest.Route{
		{
			Method:  http.MethodGet,
			Path:    "/api/v1/customers",
			Handler: listCustomersHandler(ctx),
		},
		{
			Method:  http.MethodPost,
			Path:    "/api/v1/customers",
			Handler: createCustomerHandler(ctx),
		},
		{
			Method:  http.MethodPost,
			Path:    "/api/v1/customers/:id/duplicate",
			Handler: duplicateCustomerHandler(ctx),
		},
		{
			Method:  http.MethodGet,
			Path:    "/api/v1/customers/:id/profile",
			Handler: getCustomerProfileHandler(ctx),
		},
		{
			Method:  http.MethodPut,
			Path:    "/api/v1/customers/:id/profile",
			Handler: updateCustomerProfileHandler(ctx),
		},
	})
}