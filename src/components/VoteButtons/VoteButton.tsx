import { useState, useEffect } from "react"
import { MincePieEntry, VoteRequest } from "../../Types/mincePieEntryType"

type VoteButtonProps= {
    variant: "up" | "down"
    pie: MincePieEntry
}
const VoteButton = ({variant, pie}: VoteButtonProps) => {
    if (variant=="up") { 
        return (<button onClick={() => handleUp(pie)}>up</button>)
    }
    else if (variant=="down") {
        return (<button onClick={() => handleDown(pie)}>down</button>)
    }
}

const handleUp = (pie: MincePieEntry) => {
    const manufacturer = pie.manufacturer
    const modelName = pie.modelName
    const positive: boolean = true

    const VoteRequest: VoteRequest = {
        manufacturer,
        modelName,
        positive,
    }

    fetch("http://localhost:8080/mince-pie-db/vote", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(VoteRequest)
    })
    .then((res) => res.json)
    .then((data) => console.log("voted: ", data))
    .catch((err) => console.error(err))

}


const handleDown = (pie: MincePieEntry) => {
    const manufacturer = pie.manufacturer
    const modelName = pie.modelName
    const positive: boolean = false

    const VoteRequest: VoteRequest = {
        manufacturer,
        modelName,
        positive,
    }

    fetch("http://localhost:8080/mince-pie-db/vote", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(VoteRequest)
    })
    .then((res) => res.json())
    .then((data) => console.log("voted: ", data))
    .catch((err) => console.error(err))

}

export default VoteButton