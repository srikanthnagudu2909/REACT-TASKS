import React, { useEffect, useState } from 'react'

function Cart() {
  const cardData = [
    { id: "c1", name: "Order Summary", description: "Shows total orders, revenue..." },
    { id: "c2", name: "Customer Insights", description: "Breaks down new vs returning..." },
    { id: "c3", name: "Inventory Health", description: "Tracks stock on hand..." },
    { id: "c4", name: "Support Inbox", description: "Displays open tickets..." },
    { id: "c5", name: "Marketing Performance", description: "Summarizes impressions..." },
    { id: "c6", name: "Payment Failures", description: "Lists failed payment attempts..." },
    { id: "c7", name: "Shipping Tracker", description: "Shows shipment status..." },
    { id: "c8", name: "Product Feedback", description: "Aggregates reviews..." },
  ];

  const [data, setData] = useState([]);

  useEffect(() => { 
    setData(cardData);
  }, []);

  // 🔥 array to track each card
  const [hide, setHide] = useState(
    new Array(cardData.length).fill(false)
  );

  const handleHide = (index) => {
    const updated = [...hide];
    updated[index] = !updated[index];
    setHide(updated);
  };

  return (
    <div className="grid grid-cols-3 gap-4 p-5">
      {data.map((u, index) => (
        <div key={u.id} className="border p-4 rounded">
          <p className="font-bold">{u.name}</p>

          {!hide[index] && 
            <p className="text-sm text-gray-600 mt-2">
              {u.description}
            </p>
          }

          <button
            className="mt-3 px-3 py-1 bg-blue-500 text-white rounded"
            onClick={() => handleHide(index)}
          >
            {!hide[index] ? "Hide" : "Show"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;