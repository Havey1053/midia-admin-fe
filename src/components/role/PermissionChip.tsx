interface PermissionChipProps {
  label: string;
}

export const PermissionChip = ({ label }: PermissionChipProps) => {
  // Determine color based on permission type
  const getChipColor = (permission: string) => {
    if (permission.includes('POST_')) {
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';  
    } else if (permission.includes('COMMENT_')) {
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';    
    } else if (permission.includes('USER_')) {
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'; 
    }
    return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'; 
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-1 mb-1 ${getChipColor(label)}`}>
      {label}
    </span>
  );
}; 