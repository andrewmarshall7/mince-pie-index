import { useState } from "react";
import Table from "../../Table/Table";
import NewPie from "../../NewPie/NewPie";

interface MincePieEntry {
  manufacturer: string;
  modelName: string;
  upVotes: number;
  downVotes: number;
}

const Home = () => {
  const [tempPies, setTempPies] = useState<MincePieEntry[]>([]);

  const handleAddPie = (pie: MincePieEntry) => {
    setTempPies((prev) => [...prev, pie]);
  };

  return (
    <>
      <h1>The Great Mince Pie Index</h1>

      <Table tempPies={tempPies} />

      <NewPie onAdd={handleAddPie} />
    </>
  );
};

export default Home;
