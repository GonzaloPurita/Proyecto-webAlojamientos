import { ChevronLeft, ChevronRight } from "lucide-react";
import "./PaginacionCarouselHorizontal.css";

function PaginacionCarouselHorizontal({ currentPage, setCurrentPage, total, limit }) {
  const totalPages = Math.ceil(total / limit);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  if(totalPages === 0)
    currentPage = 0

  return (
    <div className="custom-pagination">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={`pagination-button ${currentPage === 1 ? "disabled" : ""}`}
      >
        <ChevronLeft size={18} />
        <span>Anterior</span>
      </button>

      <span className="pagination-info">
        Página <strong className="page-num">{currentPage}</strong> de <strong className="page-num">{totalPages}</strong>
      </span>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages || totalPages === 0}
        className={`pagination-button ${currentPage === totalPages || totalPages === 0 ? "disabled" : ""}`}
      >
        <span>Siguiente</span>
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default PaginacionCarouselHorizontal;