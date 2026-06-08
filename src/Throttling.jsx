import { useRef } from "react";

function Throttling() {
  const throttle=useRef(false)
  function handleClick(){
  
  if(throttle.current) return
  console.log("clicked")
  throttle.current=true
  setTimeout(()=>{
  throttle.current=false
  },5000)
  }

 
  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}

export default Throttling;
// import React from "react";

// function App() {
//   let lastRun = 0;

//   const handleScroll = () => {
//     const now = Date.now();

//     // Run once every 1 second
//     if (now - lastRun > 1000) {
//       console.log("Scrolling...");
//       lastRun = now;
//     }
//   };

//   return (
//     <div
//       onScroll={handleScroll}
//       style={{
//         height: "200px",
//         overflowY: "scroll",
//         border: "1px solid black",
//       }}
//     >
//       <div style={{ height: "1000px" }}>
//         Scroll this content
//       </div>
//     </div>
//   );
// }

// export default App;