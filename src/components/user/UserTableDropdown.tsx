
interface UserTableDropdownProps {
  userId: string;
  isActive: boolean;
  canEdit: boolean;
  canDelete: boolean;
  userLocked?: boolean;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggleStatus?: () => void;
  toggleDropdown: (userId: string) => void;
}

export const UserTableDropdown = ({
  userId,
  isActive,
  canEdit,
  canDelete,
  userLocked,
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
  toggleDropdown
}: UserTableDropdownProps) => {
  return (
    <div className="relative inline-block text-left">
      <div>
        <button
          type="button"
          className="inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 shadow-xs px-3 py-2 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-blue-500"
          id={`options-menu-${userId}`}
          aria-expanded="true"
          aria-haspopup="true"
          onClick={(e) => {
            e.stopPropagation();
            toggleDropdown(userId);
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>

      {isActive && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 dark:ring-gray-700 divide-y divide-gray-100 dark:divide-gray-700 focus:outline-hidden z-10"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby={`options-menu-${userId}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="py-1" role="none">
            <button
              className="text-gray-700 dark:text-gray-300 group flex items-center px-4 py-2 text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
              role="menuitem"
              onClick={onView}
            >
              <svg className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              View Profile
            </button>
          </div>

          {canEdit && (
            <div className="py-1" role="none">
              <button
                className="text-gray-700 dark:text-gray-300 group flex items-center px-4 py-2 text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                role="menuitem"
                onClick={onEdit}
              >
                <svg className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Edit Role
              </button>
              {onToggleStatus && (
                <button
                  className="text-gray-700 dark:text-gray-300 group flex items-center px-4 py-2 text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                  role="menuitem"
                  onClick={onToggleStatus}
                >
                  <svg className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    {userLocked ? (
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    ) : (
                      <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
                    )}
                  </svg>
                  {userLocked ? 'Unlock User' : 'Lock User'}
                </button>
              )}
            </div>
          )}

          {canDelete && (
            <div className="py-1" role="none">
              <button
                className="text-red-700 dark:text-red-400 group flex items-center px-4 py-2 text-sm w-full hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-900 dark:hover:text-red-300"
                role="menuitem"
                onClick={onDelete}
              >
                <svg className="mr-3 h-5 w-5 text-red-400 dark:text-red-500 group-hover:text-red-500 dark:group-hover:text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}; 