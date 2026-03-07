export default function Pagination({ total, perPage, page, setPage }) {
  const totalPages = Math.ceil(total / perPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2 p-4">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-3 py-1 border rounded disabled:opacity-50 bg-[#ff9e15] text-white"
      >
        Prev
      </button>

      {[...Array(totalPages)].map((_, i) => {
        const pageNumber = i + 1;
        return (
          <button
            key={i}
            onClick={() => setPage(pageNumber)}
            className={`px-3 py-1 border rounded ${
              page === pageNumber ? "bg-[#000066] text-white" : ""
            }`}
          >
            {pageNumber}
          </button>
        );
      })}

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        className="px-3 py-1 border rounded disabled:opacity-50 bg-[#ff9e15] text-white"
      >
        Next
      </button>
    </div>
  );
}
