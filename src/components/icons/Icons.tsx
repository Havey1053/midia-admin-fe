import { FiUser, FiLogOut, FiShield, FiLock, FiChevronRight, FiChevronLeft } from "react-icons/fi";

const Icons = {
    User: () => <FiUser className="w-6 h-6" />,
    Logout: () => <FiLogOut className="w-6 h-6" />,
    Shield: () => <FiShield className="w-6 h-6" />,
    Users: () => <FiUser className="w-5 h-5" />,
    Permissions: () => <FiLock className="w-5 h-5" />,
    Expand: () => <FiChevronRight className="w-5 h-5" />,
    Collapse: () => <FiChevronLeft className="w-5 h-5" />,
};

export default Icons; 