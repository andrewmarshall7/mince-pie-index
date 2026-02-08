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
	router.POST("/mince-pie-db/vote", voteMincePies)

	router.Run("localhost:8080")
}

type MincePieEntry struct {
	Manufacturer string `json:"manufacturer"`
	ModelName    string `json:"modelName"`
	UpVotes      int    `json:"upVotes"`
	DownVotes    int    `json:"downVotes"`
}

type VoteRequest struct {
	Manufacturer string `json:"manufacturer"`
	ModelName    string `json:"modelName"`
	Positive     bool   `json:"positive"`
}

var MincePieDB = []MincePieEntry{
	{Manufacturer: "morrisons", ModelName: "shortcrust mince pies", UpVotes: 5, DownVotes: 2},
	{Manufacturer: "mr kipling", ModelName: "signature all butter christmas mince pies", UpVotes: 7, DownVotes: 1},
	{Manufacturer: "asda", ModelName: "smart price mince pies", UpVotes: 100, DownVotes: 1},
}

func containsManufacturer(s []MincePieEntry, str string) bool {
	for _, v := range s {
		if v.Manufacturer == str {
			return true
		}
	}
	return false
}
func containsModel(s []MincePieEntry, str string) bool {
	for _, v := range s {
		if v.ModelName == str {
			return true
		}
	}
	return false
}
func addToVote(s []MincePieEntry, model string, manufacturer string, p bool) {
	for i := range s {
		if s[i].ModelName == model && s[i].Manufacturer == manufacturer {
			if p {
				s[i].UpVotes++
			} else if !p {
				s[i].DownVotes++
			}
		}
	}
}

func getMincePies(c *gin.Context) {
	c.IndentedJSON(http.StatusOK, MincePieDB)
}

func postMincePies(c *gin.Context) {
	var newMincePie MincePieEntry

	if err := c.BindJSON(&newMincePie); err != nil {
		return
	} else if containsManufacturer(MincePieDB, newMincePie.Manufacturer) && (containsModel(MincePieDB, newMincePie.ModelName)) {
		return
	}

	MincePieDB = append(MincePieDB, newMincePie)
	c.IndentedJSON(http.StatusCreated, newMincePie)
}

func voteMincePies(c *gin.Context) {
	var req VoteRequest

	if err := c.BindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid json"})
		return
	}

	if !containsManufacturer(MincePieDB, req.Manufacturer) || !(containsModel(MincePieDB, req.ModelName)) {
		c.JSON(http.StatusNotFound, gin.H{"error": "mince pie not found"})
		return
	}
	addToVote(MincePieDB, req.ModelName, req.Manufacturer, req.Positive)
	c.JSON(http.StatusOK, gin.H{"message": "vote recorded"})
}
