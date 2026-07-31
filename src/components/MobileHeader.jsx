

function MobileHeader({ onMenuToggle }){
    return (
        <header className="mobile-header">
            <button className="menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
                <img className="menu-icon" src="/menu.svg" alt=""/>
            </button>
            <img className="header-logo" src="/rainfocus-header-logo.svg" alt="RainFocus" />
        </header>
    );
}

export default MobileHeader