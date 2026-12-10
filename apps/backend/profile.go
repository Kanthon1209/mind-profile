package main

import (
	"flag"
	"fmt"

	"github.com/Kanthon1209/mind-profile/apps/backend/internal/config"
	"github.com/Kanthon1209/mind-profile/apps/backend/internal/handler"
	"github.com/Kanthon1209/mind-profile/apps/backend/internal/svc"
	"github.com/zeromicro/go-zero/core/conf"
	"github.com/zeromicro/go-zero/rest"
)

var configFile = flag.String("f", "etc/api.yaml", "the config file")

func main() {
	flag.Parse()

	var c config.Config
	conf.MustLoad(*configFile, &c)

	server := rest.MustNewServer(c.RestConf, rest.WithCors("*"))
	defer server.Stop()

	ctx := svc.NewServiceContext(&c)
	defer ctx.Store.Close()
	fmt.Printf("SQLite database: %s\n", ctx.Store.DBPath())

	handler.RegisterHandlers(server, ctx)

	server.Start()
}