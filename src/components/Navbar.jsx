import { Link, NavLink } from "react-router-dom";
import logo from "../images/logo.png";
const Navbar = () => {
    const activlink = ({ isActive }) =>
        `text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2 ${
            isActive && "bg-black"
        }`;

    return (
        <>
            <nav className="bg-indigo-700 border-b border-indigo-500">
                <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                    <div className="flex h-20 items-center justify-between">
                        <div className="flex flex-1 items-center justify-center sm:justify-between  lg: md:items-stretch md:justify-start">
                            {/* <!-- Logo --> */}
                            <Link
                                className="flex items-center flex-shrink-0 gap-1 mr-3"
                                to="/">
                                <img
                                    className="h-10 w-auto"
                                    src={logo}
                                    alt="React Jobs"
                                />
                                <span className="hidden md:block text-white text-2xl font-bold ml-2">
                                    React Jobs
                                </span>
                            </Link>
                            <div className="md:ml-auto">
                                <div className="flex space-x-2">
                                    <NavLink
                                        to="/"
                                        className={activlink}>
                                        Home
                                    </NavLink>
                                    <NavLink
                                        to="/jobs"
                                        className={activlink}>
                                        Jobs
                                    </NavLink>
                                    <NavLink
                                        to="/add-job"
                                        className={activlink}>
                                        Add Job
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
