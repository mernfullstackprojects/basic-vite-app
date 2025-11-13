import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <>
            <header className="flex py-4 px-[100px] items-center justify-between bg-orange-300">
                <div className="logo_container">
                    <img src="/logo.png" alt="Logo" className="w-16 rounded-full"/>
                </div>
                <div className="menu_items_container">
                    <ul className="flex gap-2.5">
                        <li>
                            <Link to='/'>Home</Link>
                        </li>
                        <li>
                            <Link to='/products'>Products</Link>
                        </li>
                        <li>
                            <Link to='#'>Contact</Link>
                        </li>
                    </ul>
                </div>
            </header>
        </>
    )
}

export default Navbar