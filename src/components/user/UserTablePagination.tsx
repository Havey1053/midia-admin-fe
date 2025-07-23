
interface UserTablePaginationProps {
  currentPage: number;
  totalPages: number;
  pageNumbers: number[];
  indexOfFirstUser: number;
  indexOfLastUser: number;
  totalUsers: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (pageNumber: number) => void;
  onNextPage: () => void;
  onPreviousPage: () => void;
}

export const UserTablePagination = ({
  currentPage,
  totalPages,
  pageNumbers,
  indexOfFirstUser,
  indexOfLastUser,
  totalUsers,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  onNextPage,
  onPreviousPage
}: UserTablePaginationProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mt-6 space-y-3 sm:space-y-0">
      <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 text-center sm:text-left">
        Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{" "}
        <span className="font-medium">
          {indexOfLastUser}
        </span>{" "}
        of <span className="font-medium">{totalUsers}{hasNextPage ? '+' : ''}</span> results
      </div>

      <nav className="relative z-0 inline-flex rounded-md shadow-xs -space-x-px" aria-label="Pagination">
        <button
          onClick={onPreviousPage}
          disabled={!hasPreviousPage}
          className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium ${
            !hasPreviousPage
              ? "text-gray-300 dark:text-gray-600 cursor-not-allowed"
              : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
          }`}
        >
          <span className="sr-only">Previous</span>
          <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {pageNumbers.length <= 5 ? (
          pageNumbers.map((number) => (
            <button
              key={number}
              onClick={() => onPageChange(number)}
              className={`relative hidden sm:inline-flex items-center px-4 py-2 border text-sm font-medium ${
                currentPage === number
                  ? "z-10 bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-500 text-blue-600 dark:text-blue-300"
                  : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              {number}
            </button>
          ))
        ) : (
          <>
            <button
              onClick={() => onPageChange(1)}
              className={`relative hidden sm:inline-flex items-center px-4 py-2 border text-sm font-medium ${
                currentPage === 1
                  ? "z-10 bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-500 text-blue-600 dark:text-blue-300"
                  : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              1
            </button>
            
            {currentPage > 3 && (
              <span className="relative hidden sm:inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-400">
                ...
              </span>
            )}
            
            {pageNumbers
              .filter(number => number !== 1 && number !== totalPages && Math.abs(number - currentPage) <= 1)
              .map(number => (
                <button
                  key={number}
                  onClick={() => onPageChange(number)}
                  className={`relative hidden sm:inline-flex items-center px-4 py-2 border text-sm font-medium ${
                    currentPage === number
                      ? "z-10 bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-500 text-blue-600 dark:text-blue-300"
                      : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  {number}
                </button>
              ))
            }
            
            {currentPage < totalPages - 2 && (
              <span className="relative hidden sm:inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-400">
                ...
              </span>
            )}
            
            {totalPages > 1 && (
              <button
                onClick={() => onPageChange(totalPages)}
                className={`relative hidden sm:inline-flex items-center px-4 py-2 border text-sm font-medium ${
                  currentPage === totalPages
                    ? "z-10 bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-500 text-blue-600 dark:text-blue-300"
                    : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                {totalPages}
              </button>
            )}
          </>
        )}

        <span className="relative inline-flex sm:hidden items-center px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300">
          {currentPage} / {totalPages}
        </span>

        <button
          onClick={onNextPage}
          disabled={!hasNextPage}
          className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium ${
            !hasNextPage
              ? "text-gray-300 dark:text-gray-600 cursor-not-allowed"
              : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
          }`}
        >
          <span className="sr-only">Next</span>
          <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </nav>
    </div>
  );
}; 