function Profile( {isLoggedIn, deck} ){
    if(!isLoggedIn){
        return(
            <div>
                <h2>Profil użytkownika</h2>
                <p>Musisz się zalogować aby zobaczyć profil</p>
            </div>
        )
    }

    const completedWord = deck.filter(card => card.completed).length;
    const notCompletedWord = deck.length - completedWord;

    return(
        <div>
            <h2>Profil użytkownika</h2>
            <p>Witaj! Jesteś pomyślnie zalogowany.</p>
            <ul><p>Statystki</p>
                <li style={{color : "red"}}>Nieukończone: {notCompletedWord}</li>
                <li style={{color : "green"}}>Ukończone: {completedWord}</li>
            </ul>
        </div>
    )
}
export default Profile;