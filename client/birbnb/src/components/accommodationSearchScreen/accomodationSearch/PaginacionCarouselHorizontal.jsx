import "./PaginacionCarouselHorizontal.css"

function PaginacionCarouselHorizontal({ currentPage, setCurrentPage, total, limit }) {
  const totalPages = Math.ceil(total / limit);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="custom-pagination">
      <button onClick={handlePrevious} disabled={currentPage === 1}>
        ← Anterior
      </button>
      <span style={{ margin: "0 12px" }}>
        Página {currentPage} de {totalPages}
      </span>
      <button onClick={handleNext} disabled={currentPage === totalPages || totalPages === 0}>
        Siguiente →
      </button>
    </div>
  );
}

export default PaginacionCarouselHorizontal;