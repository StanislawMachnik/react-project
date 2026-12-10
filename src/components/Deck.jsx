import { useState } from 'react'
function Deck( {deck, setDeck, isLoggedIn} ){
    const [noteInput, setNoteInput] = useState({});

    if (!isLoggedIn) {
        return (
            <div className="page-card">
                <h1 className="page-title">Twoja talia!</h1>
                <p className="page-text">Musisz być zalogowany aby przeglądać swoją talię</p>
            </div>
        );
    }

    const deleteCard = (id) => {
        const updateDeck = deck.filter(card => card.id !== id);

        if(updateDeck){
            setDeck(updateDeck);
            localStorage.setItem("userDeck", JSON.stringify(updateDeck));
        }
    }

    const noteChange = (id, value) => {
        setNoteInput({...noteInput, [id] : value});
    }

    const saveNote = (id) => {
        const updateDeck = deck.map(card => {
            if(card.id === id){
                let newNote = "";

                if(noteInput[id] !== undefined){
                    newNote = noteInput[id];
                }
                else if(card.note){
                    newNote = noteInput[id];
                }
                return { ...card, note: newNote };
            }
            return card;
        });

        if(updateDeck){
            setDeck(updateDeck);
            localStorage.setItem("userDeck", JSON.stringify(updateDeck));
            alert("Zapisano przypis");
        }
    }

    return(
        <div className="page-card">
            <h1 className="page-title">Twoja talia!</h1>
            {deck.length === 0 ? (
                <h4>Twoja talia jest na razie pusta</h4>
            ) : (
                <ul className="deck-list">
                    {deck.map(card => (
                        <li key={card.id} className="flashcard-box">
                            <h3><strong>{card.word}</strong></h3>
                            <p className="page-text">{card.definition}</p>

                            {card.note && (
                                <>
                                    <h3><i>Twój przypis:</i></h3> 
                                    <p className='page-text'>{card.note}</p>
                                </>
                            )}

                            <div className="card-action-container">
                                <input type="text" className="text-input" placeholder="Dodaj własny przypis..." defaultValue={card.note} onChange={e => noteChange(card.id, e.target.value)}/>
                                <button className="next-btn" onClick={() => saveNote(card.id)}>
                                    Zapisz przypis
                                </button>
                            </div>

                            <button className="next-btn delete-btn" onClick={() => deleteCard(card.id)} style={{ backgroundColor: "#ff4d4d", color: "white", cursor: "pointer" }}>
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