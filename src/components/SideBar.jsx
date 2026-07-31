import { useState } from "react";

const navItems = [
  { label: 'Guide', children: [] },
  { label: 'Attendees', children: ['Attendees', 'Attendee types', 'Packages', 'Reg codes', 'Discounts'] },
  { label: 'Content', children: [] },
  { label: 'Exhibitors', children: ['CloudPulse', 'Apex Security', 'Vertex AI Labs', 'Data Dynamics', 'Nova GreenTech'] },
];

function SideBar(){

    const [activeLabel, setActiveLabel] = useState(null);

    return <div className="sidebar">
        <div className="icon-rail">
            <ul className="icons">
                <li><button><img className="rf-mini-logo" src="/rainfocus-logo.svg" alt="RainFocus"/></button></li>
                <li><button><img src="/summit-logo-sm.svg" alt="RainFocus Summit"/></button></li>
            </ul>
            <div className="profile"><button><img src="/profile.svg" alt="Profile"/></button></div>
        </div>
        <div className="sidebar-panel">
            <div className="header">RainFocus Summit</div>
            <div className="place-date">Lehi, UT | December 15th</div>
            <div className="search-box">
                <img className="search-icon" src="/search-icon.svg" alt="" />
                <input type="search" aria-label="Search" role="search" className="search-input" placeholder="Search"/>
            </div>
            <nav className="nav-list">
                <ul>
                    {navItems.map((item) => {
                        const isActive = item.label === activeLabel;
                        return(
                            <li key={item.label}>
                                
                                <button 
                                    className={isActive ? 'nav-item active' : 'nav-item'}
                                    onClick={() => {
                                        if (item.label != activeLabel){
                                            setActiveLabel(item.label)
                                        }else{
                                            setActiveLabel(null);
                                        }
                                        
                                    }

                                    }
                                >   <span className="nav-dot"></span>
                                    <span className="btn-txt">{item.label}</span>
                                </button>
                                
                                {isActive && item.children.length > 0 && (
                                    <ul className="sub-menu">
                                        {item.children.map((child) => (
                                        <li key={child}>
                                            <button>{child}</button>
                                        </li>
                                    ))}
                                    </ul>
                                )}

                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    </div>
}

export default SideBar