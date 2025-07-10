import { createContext, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icons from '../../icons/Icons';

interface SidebarContextType {
  expanded: boolean;
  toggleSidebar: () => void;
}

export const SidebarContext = createContext<SidebarContextType>({
  expanded: true,
  toggleSidebar: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

const Sidebar = () => {
  const { expanded, toggleSidebar } = useSidebar();
  const location = useLocation();
  
  const navItems = [
    {
      title: 'Manage User',
      icon: <Icons.Users />,
      path: '/users',
    },
    {
      title: 'Manage Permission',
      icon: <Icons.Permissions />,
      path: '/roles',
    },
  ];

  return (
    <aside
      className={`h-screen bg-gray-800 text-white transition-all duration-300 ${
        expanded ? 'w-64' : 'w-20'
      } fixed left-0 top-0 z-10`}
    >
      <div className="flex justify-end p-4">
        <button 
          onClick={toggleSidebar}
          className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-gray-700"
        >
          {expanded ? <Icons.Collapse /> : <Icons.Expand />}
        </button>
      </div>

      <div className="mt-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-4 py-3 ${
              location.pathname === item.path 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-300 hover:bg-gray-700'
            } transition-colors duration-200`}
          >
            <div className="flex items-center justify-center w-8 h-8">
              {item.icon}
            </div>
            {expanded && (
              <span className="ml-3 transition-opacity duration-200">
                {item.title}
              </span>
            )}
          </Link>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar; 