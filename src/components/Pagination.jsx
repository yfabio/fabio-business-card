const Pagination = ({ page, per_page, data, onChange }) => {
  return (
    <div className="flex items-center justify-center text-sm mt-8 gap-2">
      <button
        onClick={onChange}
        name="previous"
        disabled={page === 1}
        className="paginationButton"
        href="#">
        Previous
      </button>
      <span className="text-lg font-thin text-center px-4">
        page {page} of {data.pages}
      </span>
      <button
        onClick={onChange}
        name="next"
        disabled={page + per_page > data.totalRepos}
        className="paginationButton">
        Next
      </button>
    </div>
  );
};

export default Pagination;
