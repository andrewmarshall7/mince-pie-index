import { useEffect, useState } from "react";
import VoteButton from "../VoteButtons/VoteButton";
import { MincePieEntry } from "../../Types/mincePieEntryType";

interface EntryProps {
  tempPies: MincePieEntry[];
}

export default function Entry({ tempPies }: EntryProps) {
  const [pies, setPies] = useState<MincePieEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/mince-pie-db")
      .then((res) => res.json())
      .then((data: MincePieEntry[]) => {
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

  if (loading) {
    return (
      <tbody>
        <tr>
          <td colSpan={9}>Loading mince pies…</td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {pies.map((pie, i) => (
        <tr key={`db-${i}`}>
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
      ))}

      {tempPies.map((tempPie, i) => (
        <tr key={`temp-${i}`}>
          <td>{pies.length + i}</td>
          <td>{tempPie.manufacturer}</td>
          <td>{tempPie.modelName}</td>
          <td>{tempPie.upVotes}</td>
          <td>{tempPie.downVotes}</td>
          <td>{tempPie.upVotes - tempPie.downVotes}</td>
          <td>{tempPie.upVotes + tempPie.downVotes}</td>
          <td><VoteButton variant="up" pie={tempPie} /></td>
          <td><VoteButton variant="down" pie={tempPie} /></td>
        </tr>
      ))}
    </tbody>
  );
}
