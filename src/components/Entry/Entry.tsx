import { useEffect, useState } from "react";
import VoteButton from "../VoteButtons/VoteButton"
interface MincePieEntry {
  manufacturer: string;
  modelName: string;
  upVotes: number;
  downVotes: number;
}

export default function MincePieList() {
  const [pies, setPies] = useState<MincePieEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/mince-pie-db")
      .then((res) => res.json())
      .then((data: MincePieEntry[]) => {
        // Sort pies by score (upVotes - downVotes) descending before setting state
        const sorted = [...data].sort((a, b) => {
          const scoreA = a.upVotes - a.downVotes;
          const scoreB = b.upVotes - b.downVotes;
          return scoreB - scoreA;
        });
        setPies(sorted);
        setLoading(false);
      })
      .catch((error) => console.error("API error:", error));
  }, []);

return (
    <tbody>
      {loading ? (
        <tr>
          <td colSpan={9}>Loading mince pies…</td>
        </tr>
      ) : (
        pies.map((pie, i) => (
          <tr key={i}>
            <td>{i}</td>
            <td>{pie.manufacturer}</td>
            <td>{pie.modelName}</td>
            <td>{pie.upVotes}</td>
            <td>{pie.downVotes}</td>
            <td>{pie.upVotes - pie.downVotes}</td>
            <td>{pie.upVotes + pie.downVotes}</td>
            <td><VoteButton variant="up" pie={pie} /></td>
            <td><VoteButton variant="down" pie={pie} /></td>
          </tr>
        ))
      )}
    </tbody>
  );
}
