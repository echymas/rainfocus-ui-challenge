import { useState } from "react";

import MobileHeader from "./components/MobileHeader"
import SideBar from "./components/SideBar"
import EventSetup from "./components/EventSetup"

function App() {

    const [isMenuOpen, setisMenuOpen] = useState(false);

    return (
        <div className="app">
            <MobileHeader onMenuToggle={() => setisMenuOpen(!isMenuOpen)} />
            <aside className={isMenuOpen ? 'sidebar-wrapper open' : 'sidebar-wrapper'}>
                <SideBar />
            </aside>
            <main className="main-content">
                <EventSetup></EventSetup>
            </main>
        </div>
    )
}

export default App
