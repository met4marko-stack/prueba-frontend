const PaginationControls = ({ postsPerPage, totalPosts, currentPage, setCurrentPage, simpleMode }) => {
  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) pageNumbers.push(i);

  if (totalPosts === 0) return null;

  return (
    <nav className="flex items-center justify-between">
      <button
        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-100"
      >
        Ant.
      </button>

      {!simpleMode && (
        <span className="text-sm text-gray-500">
           Página {currentPage} de {pageNumbers.length}
        </span>
      )}
      
      {simpleMode && (
         <span className="text-xs font-bold text-gray-600">{currentPage}/{pageNumbers.length}</span>
      )}

      <button
        onClick={() => setCurrentPage(prev => Math.min(prev + 1, pageNumbers.length))}
        disabled={currentPage === pageNumbers.length}
        className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-100"
      >
        Sig.
      </button>
    </nav>
  );
};

export default PaginationControls;