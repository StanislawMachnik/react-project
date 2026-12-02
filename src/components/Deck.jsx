import { useState } from 'react'
function Deck( {deck, setDeck, isLoggedIn} ){
    const [noteInput, setNoteInput] = useState({});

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

                            {card.note && (
                                <p style={{fontStyle: "italic" }}>
                                    <strong>Twój przypis:</strong> 
                                    <br></br>
                                    {card.note}
                                </p>
                            )}

                            <div style={{ marginTop: "1vh" }}>
                                <input type="text" placeholder="Dodaj własny przypis..." defaultValue={card.note} onChange={e => noteChange(card.id, e.target.value)}/>
                                <button onClick={() => saveNote(card.id)}>
                                    Zapisz przypis
                                </button>
                            </div>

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