export default function Pagination({ total, limit, skip, setSkip }) {
    const currentPage = skip / limit;
  
    return (
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          disabled={skip === 0}
          onClick={() => setSkip(skip - limit)}
          className="border px-4 py-1 rounded-2xl"
        >
          Prev
        </button>
  
        <span>Page {currentPage + 1}</span>
  
        <button
          disabled={skip + limit >= total}
          onClick={() => setSkip(skip + limit)}
          className="border px-4 py-1 rounded-2xl"
        >
          Next
        </button>
      </div>
    );
  }