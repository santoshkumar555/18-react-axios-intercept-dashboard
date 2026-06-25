import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar1 from "./global/Header";
import Sidebar1 from "./global/SideBar";

const Home = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [toggled, setToggled] = useState(false);

    return (
        <div className="h-screen flex flex-col">
            <Navbar1 isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar1
                    isOpen={isSidebarOpen}
                    toggled={toggled}
                    setToggled={setToggled}
                />
                <main className="flex-1 p-2 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Home;
