import React from "react";

interface UserTableHeaderProps {
  itemsPerPage: number;
  itemsPerPageOptions: number[];
  searchTerm: string;
  onItemsPerPageChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddUserClick: () => void;
  onAssignRoleClick: () => void;
}

export const UserTableHeader = ({
  itemsPerPage,
  itemsPerPageOptions,
  searchTerm,
  onItemsPerPageChange,
  onSearchChange,
  onAddUserClick,
  onAssignRoleClick,
}: UserTableHeaderProps) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-6">
      <div className="flex items-center space-x-2 mb-4 md:mb-0">
        <label htmlFor="itemsPerPage" className="text-sm text-gray-700 dark:text-gray-300">Show:</label>
        <select
          id="itemsPerPage"
          value={itemsPerPage}
          onChange={onItemsPerPageChange}
          className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 dark:focus:border-blue-500 block w-20 p-2"
        >
          {itemsPerPageOptions.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className="text-sm text-gray-700 dark:text-gray-300">entries</span>
      </div>

      <div className="flex items-center justify-between w-full md:w-auto">
        <div className="relative flex-grow md:w-[500px] mr-4">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0114 0Z" />
            </svg>
          </div>
          <input
            type="text"
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-300 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 dark:focus:border-blue-500 block w-full pl-10 p-2.5 placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="Search User by name, role, ID or any related keywords"
            value={searchTerm}
            onChange={onSearchChange}
          />
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onAddUserClick}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add New User
          </button>

          <button
            onClick={onAssignRoleClick}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
            Assign Role
          </button>
        </div>
      </div>
    </div>
  );
}; 