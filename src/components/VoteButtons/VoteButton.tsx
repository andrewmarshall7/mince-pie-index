import { useState, useEffect } from "react"

type VoteButtonProps= {
    variant: "up" | "down"
    index: number
}
const VoteButton = ({variant, index}: VoteButtonProps) => {
    if (variant=="up") { 
        return (<button onClick={() => handleUp(index)}>up</button>)
    }
    else if (variant=="down") {
        return (<button onClick={() => handleDown(index)}>down</button>)
    }
}

const handleUp = (index: number) => {console.log("up", index)}// add one ot upvotes
const handleDown = (index: number) => {console.log("down", index)} // add one to downvotes

export default VoteButton