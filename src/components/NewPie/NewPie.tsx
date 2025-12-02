import { useState } from "react";

const NewPie = () => {
  const [showForm, setShowForm] = useState(false);

  const handleNewPie = () => setShowForm((s) => !s);

  return (
    <>
      <button onClick={handleNewPie}>New Pie</button>
      {showForm && (
        <form className="newPieForm">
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
