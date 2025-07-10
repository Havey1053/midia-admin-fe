interface RoleTableHeaderProps {
  isAdmin: boolean;
  onAddRoleClick: () => void;
}

export const RoleTableHeader = ({ isAdmin, onAddRoleClick }: RoleTableHeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-xl font-semibold text-gray-800"></h2>
      {isAdmin && (
        <button
          onClick={onAddRoleClick}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add New Role
        </button>
      )}
    </div>
  );
}; 