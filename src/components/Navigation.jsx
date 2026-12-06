import { Link, useNavigate} from "react-router";

function Navigation({ isLoggedIn, onToggleLogin, flashcardCount = 0 }) {
    const navigate = useNavigate();

    const toggleClick = () => {
        onToggleLogin();

        if (isLoggedIn) {
            navigate('/');
        }
    };
    return(
        <nav>
            <div className="nav-links">
                <Link to="/" className="nav-link">Szukaj</Link>
                <Link to="/talia" className="nav-link">Moja talia: ({flashcardCount})</Link>
                <Link to="/nauka" className="nav-link">Tryb nauki</Link>
                
                {isLoggedIn ? (<Link to="/profil" className="nav-link">Profil</Link>) : 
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