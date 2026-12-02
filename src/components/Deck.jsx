function Deck( {deck, setDeck, isLoggedIn} ){
    if (!isLoggedIn) {
        return (
            <div>
                <h2>Twoja talia!</h2>
                <p>Musisz być zalogowany aby przeglądać swoją talię</p>
            </div>
        );
    }

    const deleteCard = (id) => {
        const updateDeck = deck.filter(card => card.id !== id);
        setDeck(updateDeck);
        localStorage.setItem("userDeck", JSON.stringify(updateDeck));
    }

    return(
        <div>
            <h2>Twoja talia!</h2>
            {deck.length === 0 ? (
                <h4>Twoja talia jest na razie pusta</h4>
            ) : (
                <ul>
                    {deck.map(card => (
                        <li key={card.id} style={{ marginBottom: "2.5vh", borderBottom: "1px solid white", paddingBottom: "1vh" }}>
                            <p><strong>{card.word}</strong></p>
                            <p>{card.definition}</p>
                            <button onClick={() => deleteCard(card.id)} style={{ backgroundColor: "#ff4d4d", color: "white", cursor: "pointer" }}>
                                Usuń 
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
export default Deck;