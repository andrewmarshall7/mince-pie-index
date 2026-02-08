import { useState } from "react";
import { MincePieEntry, VoteRequest } from "../../Types/mincePieEntryType";

type VoteButtonProps = {
  variant: "up" | "down";
  pie: MincePieEntry;
};

const VoteButton = ({ variant, pie }: VoteButtonProps) => {
  const [clicked, setClicked] = useState(false);

  const handleVote = async (positive: boolean) => {
    if (clicked) return;
    setClicked(true);

    const voteRequest: VoteRequest = {
      manufacturer: pie.manufacturer,
      modelName: pie.modelName,
      positive,
    };

    try {
      const res = await fetch("http://localhost:8080/mince-pie-db/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(voteRequest),
      });

      const data = await res.json();
      console.log("voted: ", data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button onClick={() => handleVote(variant === "up")} disabled={clicked}>
      {variant}
    </button>
  );
};

export default VoteButton;
