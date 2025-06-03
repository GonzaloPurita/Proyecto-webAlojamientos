import { Outlet } from "react-router"
import Header from "../header/Header.jsx";
import Footer from "../footer/Footer.jsx";

function Layout() {
    return (
        <>
            <Header></Header>
            <Footer></Footer>
            <Outlet />
        </> 
    )
}

export default Layout