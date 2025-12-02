package main

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	gin.SetMode(gin.ReleaseMode)

	router := gin.Default()
	router.SetTrustedProxies(nil)

	router.Use(cors.New(cors.Config{
		AllowOrigins: []string{"*"},
		AllowMethods: []string{"GET", "POST", "OPTIONS"},
		AllowHeaders: []string{"Origin", "Content-Type"},
	}))

	router.GET("/mince-pie-db", getMincePies)
	router.POST("/mince-pie-db", postMincePies)

	router.Run("localhost:8080")
}

type MincePieEntry struct {
	Manufacturer string `json:"manufacturer"`
	ModelName    string `json:"modelName"`
	UpVotes      int    `json:"upVotes"`
	DownVotes    int    `json:"downVotes"`
}

var MincePieDB = []MincePieEntry{
	{Manufacturer: "morrisons", ModelName: "shortcrust mince pies", UpVotes: 5, DownVotes: 2},
	{Manufacturer: "mr kipling", ModelName: "signature all butter christmas mince pies", UpVotes: 7, DownVotes: 1},
	{Manufacturer: "asda", ModelName: "smart price mince pies", UpVotes: 100, DownVotes: 1},
}

// getAlbums responds with the list of all albums as JSON.
func getMincePies(c *gin.Context) {
	c.IndentedJSON(http.StatusOK, MincePieDB)
}

func postMincePies(c *gin.Context) {
	var newMincePie MincePieEntry

	if err := c.BindJSON(&newMincePie); err != nil {
		return
	}

	MincePieDB = append(MincePieDB, newMincePie)
	c.IndentedJSON(http.StatusCreated, newMincePie)
}
