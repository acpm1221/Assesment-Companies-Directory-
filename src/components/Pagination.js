import React from "react";

function Pagination({ page, maxPage, setPage }) {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Previous
      </button>
      <span>
        Page {page} / {maxPage || 1}
      </span>
      <button
        disabled={page === maxPage || maxPage === 0}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
