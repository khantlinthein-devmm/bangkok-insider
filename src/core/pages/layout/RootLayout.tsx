import { Outlet } from "@tanstack/react-router"
import Footer from "../../components/footer"

const RootLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <main>
                <Outlet/>
            </main>

            <Footer/>
        </div>
    )
}

export default RootLayout;