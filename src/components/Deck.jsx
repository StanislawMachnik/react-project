import { useState } from 'react'
function Deck( {deck, setDeck, isLoggedIn} ){
    const [noteInput, setNoteInput] = useState({});

    if (!isLoggedIn) {
        return (
            <div className="page-card">
                <h2 className="page-title">Twoja talia!</h2>
                <p className="page-text">Musisz być zalogowany aby przeglądać swoją talię</p>
            </div>
        );
    }

    const deleteCard = (id) => {
        const updateDeck = deck.filter(card => card.id !== id);
        setDeck(updateDeck);
        localStorage.setItem("userDeck", JSON.stringify(updateDeck));
    }

    const noteChange = (id, value) => {
        setNoteInput({...noteInput, [id] : value});
    }

    const saveNote = (id) => {
        const updateDeck = deck.map(card => {
            if(card.id === id){
                const newNote = noteInput[id] !== undefined ? noteInput[id] : (card.note || "");
                return { ...card, note: newNote };
            }
            return card;
        });

        setDeck(updateDeck);
        localStorage.setItem("userDeck", JSON.stringify(updateDeck));
        alert("Zapisano przypis");
    }

    return(
        <div className="page-card">
            <h2 className="page-title">Twoja talia!</h2>
            {deck.length === 0 ? (
                <h4>Twoja talia jest na razie pusta</h4>
            ) : (
                <ul className="deck-list">
                    {deck.map(card => (
                        <li key={card.id} className="flashcard-box">
                            <p className="page-text"><strong>{card.word}</strong></p>
                            <p className="page-text">{card.definition}</p>

                            {card.note && (
                                <p className="page-text">
                                    <strong><i>Twój przypis:</i></strong> 
                                    <br></br>
                                    {card.note}
                                </p>
                            )}

                            <div className="card-action-container">
                                <input type="text" className="text-input" placeholder="Dodaj własny przypis..." defaultValue={card.note} onChange={e => noteChange(card.id, e.target.value)}/>
                                <button className="next-btn" onClick={() => saveNote(card.id)}>
                                    Zapisz przypis
                                </button>
                            </div>

                            <button className="next-btn delete-btn"onClick={() => deleteCard(card.id)} style={{ backgroundColor: "#ff4d4d", color: "white", cursor: "pointer" }}>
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