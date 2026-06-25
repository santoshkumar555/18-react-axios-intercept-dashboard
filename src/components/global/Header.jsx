import { GiHamburgerMenu } from "react-icons/gi";
import { FaUserCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Navbar1 = ({ isOpen, setIsOpen }) => {
    const navbarClass = "h-16 w-screen flex items-center justify-between px-4 bg-rose-50 text-rose-900 hover:bg-rose-100 border-b-3 border-rose-200";
    const iconButtonClass = "p-2 rounded-md text-rose-900 hover:bg-stone-100 hover:text-emerald-900 cursor-pointer";

    return (
        <div className={navbarClass}>
            <button className={iconButtonClass} onClick={() => setIsOpen(!isOpen)}>
                <GiHamburgerMenu size={25} />
            </button>
            <NavLink to={"/login"}>
                <button className={iconButtonClass}> <FaUserCircle size={25} /> </button>
            </NavLink>
        </div>
    );
};

export default Navbar1;
