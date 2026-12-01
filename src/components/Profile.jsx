function Profile({ uncompletedWords = 0, completedWords = 0 }){
    return(
        <div>
            <h2>Profil użytkownika</h2>
            <p>Witaj! Jesteś pomyślnie zalogowany.</p>
            <ul><p>Statystki</p>
                <li style={{color : "red"}}>Nieukończone: {uncompletedWords}</li>
                <li style={{color : "green"}}>Ukończone: {completedWords}</li>
            </ul>
        </div>
    )
}
export default Profile;