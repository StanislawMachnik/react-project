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
        <div>
            <nav>
                <Link to="/" style={{margin: "5vh"}}>Szukaj</Link>
                <Link to="/talia" style={{margin: "5vh"}}>Moja talia: ({flashcardCount})</Link>
                <Link to="/nauka" style={{margin: "5vh"}}>Tryb nauki</Link>
                
                {isLoggedIn ? (<Link to="/profil" style={{margin: "5vh"}}>Profil</Link>) : 
                (
                    <span style={{margin: "5vh", color: "gray", cursor: "not-allowed"}}>
                        Profil (zaloguj się)
                    </span>
                )}
            </nav>
            <div>
                <button onClick={toggleClick}>
                    {isLoggedIn ? 'Wyloguj' : 'Zaloguj'}
                </button>
            </div>
        </div>
    )
}
export default Navigation;