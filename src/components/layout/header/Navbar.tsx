import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Data } from "../../../store/Data";
import LogoutButton from "../../auth/LogoutButton";
import Icons from "../../icons/Icons";
import { RolesTable } from "../../role/RolesTable";
import { UsersTable } from "../../user/UsersTable";
import Sidebar, { SidebarContext, useSidebar } from "../sidebar/Sidebar";
import BrandLogo from './BrandLogo';
import ThemeSwitcher from "./ThemeSwitcher";

const MainContent = () => {
    const location = useLocation();
    const { currentUser } = Data();
    const { expanded } = useSidebar();

    const renderContent = () => {
        switch (location.pathname) {
            case '/users':
                return (
                    <>
                        <div className="flex justify-center items-center mb-6">
                            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                                Users Details
                            </h2>
                        </div>
                        <UsersTable />
                    </>
                );
            case '/roles':
                return (
                    <>
                        <div className="flex justify-center items-center mb-6">
                            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                                Roles & Permissions
                            </h2>
                        </div>
                        <RolesTable />
                    </>
                );
            default:
                return (
                    <>
                        <div className="flex justify-center items-center mb-6">
                            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                                Users Details
                            </h2>
                        </div>
                        <UsersTable />
                    </>
                );
        }
    };

    return (
        <div className={`transition-all duration-300 ${expanded ? 'ml-64' : 'ml-20'} flex-1`}>
            {/* Top header */}
            <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs">
                <div className="h-16 px-4 flex items-center justify-between">
                    <div className="flex items-center">
                        <BrandLogo />
                    </div>

                    <div className="flex items-center space-x-4">
                        <ThemeSwitcher />
                        <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 mr-2">
                                <Icons.User />
                            </div>
                            <div className="hidden md:block">
                                <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    {currentUser?.name || "Admin User"}
                                </div>
                                <div className="text-xs text-gray-500">
                                    {currentUser?.email || "admin@example.com"}
                                </div>
                            </div>
                        </div>
                        <LogoutButton />
                    </div>
                </div>
            </div>

            {/* Content area */}
            <div className="px-6 py-6 w-full min-h-screen">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xs p-6 w-full">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

const Navbar = () => {
    const [expanded, setExpanded] = useState(true);

    const toggleSidebar = () => {
        setExpanded((curr) => !curr);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-row">
            <SidebarContext.Provider value={{ expanded, toggleSidebar }}>
                <Sidebar />
                <MainContent />
            </SidebarContext.Provider>
        </div>
    );
};

export default Navbar; 