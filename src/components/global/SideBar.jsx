import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { FaHome, FaListUl } from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { FaBoxArchive } from "react-icons/fa6";
import { HiPlus } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import img from "../../assets/dashboardLogo.png";

const Sidebar1 = ({ isOpen, toggled }) => {
    const menuWrapperClass = "h-full bg-rose-50 text-rose-900 hover:bg-rose-100 border-r-3 border-rose-200";
    const mainMenuItemClass = "text-rose-900 hover:bg-rose-100 hover:text-rose-900";
    const subMenuItemClass = "bg-rose-50 text-rose-900 hover:bg-rose-100 hover:text-rose-900";

    return (
        <Sidebar collapsed={!isOpen} transitionDuration={800} breakPoint="md" toggled={toggled}>
            <Menu className={menuWrapperClass}>

                {isOpen && (
                    <div className="flex flex-col items-center py-4">
                        <img src={img} alt="logo" className="h-20" />
                        <p className="text-xl font-semibold text-rose-900 my-1 tracking-wide">
                            Santosh Kumar
                        </p>
                        <p className="text-sm font-medium text-rose-700 my-1 uppercase tracking-wider">
                            Admin
                        </p>
                    </div>
                )}

                <MenuItem icon={<FaHome size={22} />} component={<NavLink to="/dashboard" />} className={mainMenuItemClass}>
                    Dashboard
                </MenuItem>

                <SubMenu label="Category" icon={<MdCategory size={22} />} className={mainMenuItemClass} animationduration={800}>
                    <MenuItem component={<NavLink to="/categories" />} icon={<FaListUl size={15} />} className={subMenuItemClass}>
                        Category List
                    </MenuItem>
                    <MenuItem component={<NavLink to="/categories/add" />} icon={<HiPlus size={15} />} className={subMenuItemClass}>
                        Add Category
                    </MenuItem>
                </SubMenu>

                <SubMenu label="Product" icon={<FaBoxArchive size={22} />} className={mainMenuItemClass} animationduration={800}>
                    <MenuItem component={<NavLink to="/products" />} icon={<FaListUl size={15} />} className={subMenuItemClass}>
                        Product List
                    </MenuItem>
                    <MenuItem component={<NavLink to="/products/add" />} icon={<HiPlus size={15} />} className={subMenuItemClass}>
                        Add Product
                    </MenuItem>
                </SubMenu>
            </Menu>
        </Sidebar>
    );
};

export default Sidebar1;
