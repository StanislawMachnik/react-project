function Profile({ isLoggedIn, deck }) {
    if (!isLoggedIn) {
        return (
            <div className="page-card">
                <h2 className="page-title">Profil użytkownika</h2>
                <p className="page-text">Musisz się zalogować aby zobaczyć profil</p>
            </div>
        );
    }

    const completedWord = deck.filter(card => card.completed).length;
    const notCompletedWord = deck.length - completedWord;

    return (
        <div className="page-card">
            <h2 className="page-title">Profil użytkownika</h2>
            <p className="page-text">Witaj! Jesteś pomyślnie zalogowany</p>
            
            <div className="profile-stats">
                <p className="page-text profile-stats-title">Statystyki:</p>
                <ul className="profile-list">
                    <li className="page-text text-red">Nieukończone: {notCompletedWord}</li>
                    <li className="page-text text-green">Ukończone: {completedWord}</li>
                </ul>
            </div>
        </div>
    );
}
export default Profile;