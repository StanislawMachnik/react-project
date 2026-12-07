import { Link, useLocation, useNavigate} from "react-router";

function Navigation({ isLoggedIn, onToggleLogin, flashcardCount = 0 }) {
    const navigate = useNavigate();
    const location = useLocation();
    const toggleClick = () => {
        onToggleLogin();

        if (isLoggedIn) {
            navigate('/');
        }
    };
    return(
        <nav>
            <div className="nav-links">
                <Link to="/" className={`nav-link ${location.pathname === "/" ? "nav-link-active" : ""}`}>Szukaj</Link>
                <Link to="/talia" className={`nav-link ${location.pathname === "/talia" ? "nav-link-active" : ""}`}>Moja talia: ({flashcardCount})</Link>
                <Link to="/nauka" className={`nav-link ${location.pathname === "/nauka" ? "nav-link-active" : ""}`}>Tryb nauki</Link>
                
                {isLoggedIn ? (<Link to="/profil" className={`nav-link ${location.pathname === "/profil" ? "nav-link-active" : ""}`}>Profil</Link>) : 
                (
                    <span>
                        Profil (zaloguj się)
                    </span>
                )}
            </div>
            <div>
                <button onClick={toggleClick} className="nav-btn next-btn">
                    {isLoggedIn ? 'Wyloguj' : 'Zaloguj'}
                </button>
            </div>
        </nav>
    )
}
export default Navigation;