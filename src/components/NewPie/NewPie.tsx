import { useState } from "react";

interface MincePieEntry {
  manufacturer: string;
  modelName: string;
  upVotes: number;
  downVotes: number;
}

const NewPie = ({ onAdd }: { onAdd: (pie: MincePieEntry) => void }) => {
  const [showForm, setShowForm] = useState(false);

  const handleNewPie = () => setShowForm((s) => !s);

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const manufacturer = (form.elements.namedItem("manufacturer") as HTMLInputElement).value;
    const modelName = (form.elements.namedItem("modelName") as HTMLInputElement).value;
    const quality = (form.elements.namedItem("quality") as RadioNodeList).value;

    const currentEntry: MincePieEntry = {
      manufacturer,
      modelName,
      upVotes: quality === "good" ? 1 : 0,
      downVotes: quality === "bad" ? 1 : 0,
    };

    // add to temp list
    onAdd(currentEntry);

    // (optional) send to backend
    fetch("http://localhost:8080/mince-pie-db", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currentEntry),
    });

    form.reset();
    setShowForm(false);
  };

  return (
    <>
      <button onClick={handleNewPie}>New Pie</button>

      {showForm && (
        <form className="newPieForm" onSubmit={submitHandler}>
          <input type="text" name="manufacturer" placeholder="Manufacturer" />
          <input type="text" name="modelName" placeholder="Model name" />

          <label><input type="radio" name="quality" value="good" /> Good</label>
          <label><input type="radio" name="quality" value="bad" /> Bad</label>

          <input type="submit" value="Submit" />
        </form>
      )}
    </>
  );
};

export default NewPie;
