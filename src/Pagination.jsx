import React, { useState } from "react";

function Pagination() {

  const [page, setPage] = useState(1);

  const items = Array.from(
    { length: 100 },
    (_, i) => `Item ${i + 1}`
  );

  const perPage = 10;

  const start = (page - 1) * perPage;

  const currentData = items.slice(
    start,
    start + perPage
  );

  return (
    <div>

      {/* Items */}
      {currentData.map((item) => (
        <h3 key={item}>{item}</h3>
      ))}

      {/* Buttons */}
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span> Page {page} </span>

      <button
        disabled={page === 10}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;