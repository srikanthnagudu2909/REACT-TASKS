
import { useState, useEffect } from "react";

function App() {
  const [checked, setChecked] = useState(() => {
    const saved = localStorage.getItem("checked");
    return saved ? JSON.parse(saved) : [];
  });

  const handlechekck = (e) => {
    const { value, checked: ischecked } = e.target;
     console.log(ischecked,value,"click")

    if (value === "all") {
      setChecked(ischecked ? ["1", "2", "3", "4"] : []);
    } else {
      if (ischecked) {
        console.log(checked,value)
        setChecked([...checked, value]);
      } else {
        setChecked(checked.filter((item) => item !== value));
      }
    }
  };

  // 🔥 Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("checked", JSON.stringify(checked));
  }, [checked]);

  return (
    <>
      <label>
        <input
          type="checkbox"
          value="1"
          checked={checked.includes("1")}
          onChange={handlechekck}
        /> 1
      </label>

      <label>
        <input
          type="checkbox"
          value="2"
          checked={checked.includes("2")}
          onChange={handlechekck}
        /> 2
      </label>

      <label>
        <input
          type="checkbox"
          value="3"
          checked={checked.includes("3")}
          onChange={handlechekck}
        /> 3
      </label>

      <label>
        <input
          type="checkbox"
          value="4"
          checked={checked.includes("4")}
          onChange={handlechekck}
        /> 4
      </label>

      <label>
        <input
          type="checkbox"
          value="all"
          checked={checked.length === 4}
          onChange={handlechekck}
        /> All
      </label>
    </>
  );
}

export default App;