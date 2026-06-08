import React, { useState } from "react";

function ColurCart() {
  const totalBoxes = 9; // number of grid items

  const [colors, setColors] = useState(
    new Array(totalBoxes).fill("white")
  );

  // 🎨 random color
  const randomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const handleMouseEnter = (index) => {  
    const updated = [...colors];
    updated[index] = randomColor();
    console.log(updated)
    setColors(updated);
    setTimeout(() => {
      setColors((prev) => {
        const newColors = [...prev];
        newColors[index] = "white";
        return newColors;
      });
    }, 2000);
  };

  // const handleMouseLeave = (index) => {
  //   const updated = [...colors];
  //   updated[index] = "white";
  //   setColors(updated);
    
  // };

  return (
    <div className="grid grid-cols-3 gap-4 p-5">
      {colors.map((color, index) => (
        <div
          key={index}
          className="h-32 border flex items-center justify-center rounded transition-all duration-300"
          style={{ backgroundColor: color }}
          onMouseEnter={() => handleMouseEnter(index)}
          // onMouseLeave={() => handleMouseLeave(index)}
        >
          Box {index + 1}
        </div>
      ))}
    </div>
  );
}

export default ColurCart;