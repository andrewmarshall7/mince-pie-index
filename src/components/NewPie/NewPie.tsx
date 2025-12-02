import { useEffect, useState } from "react";

interface MincePieEntry {
  manufacturer: string;
  modelName: string;
  upVotes: number;
  downVotes: number;
}

const NewPie = () => {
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

  fetch("http://localhost:8080/mince-pie-db", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(currentEntry),
  })
    .then((res) => res.json())
    .then((data) => console.log("Added:", data))
    .catch((err) => console.error(err));
};



  return (
    <>
      <button onClick={handleNewPie}>New Pie</button>
      {showForm && (
        <form className="newPieForm" onSubmit={submitHandler}>
          <input
            type="text"
            id="manufacturer"
            name="manufacturer"
            placeholder="Manufacturer"
          />
          <input type="text" id="modelName" name="modelName" placeholder="Model name" />
          <label>
            <input type="radio" name="quality" value="good" /> Good
          </label>
          <label>
            <input type="radio" name="quality" value="bad" /> Bad
          </label>
          <input type="submit" value="Submit"/>
        </form>
      )}
    </>
  );
};


export default NewPie;
