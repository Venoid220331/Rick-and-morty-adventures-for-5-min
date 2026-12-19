function Pagination({ page, totalPages, loading, onPageChange }) {
    return (
        <div className="pagination">
            <button onClick={() => onPageChange(page - 1)} disabled={page === 1 || loading}>
                Back
            </button>

            <span className="page-info">PAGE NUMBER: {page}</span>

            <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages || loading}>
                Next
            </button>
        </div>
    );
}

export default Pagination;