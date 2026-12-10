import { useState } from 'react'

function LearningMode( {isLoggedIn, deck, setDeck} ){
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false);

    if(!isLoggedIn){
        return(
            <div className="page-card">
                <h1 className="page-title">Tryb nauki</h1>
                <p className="page-text">Musisz być zalogowany aby rozpocząć naukę</p>
            </div>
        );
    }

    if(!deck || deck.length === 0){
        return (
            <div className="page-card">
                <h1 className="page-title">Tryb nauki</h1>
                <p className="page-text">Twoja talia jest pusta, dodaj coś aby rozpocząć naukę</p>
            </div>
        );
    }

    let safeIndex = currentIndex;
        if(currentIndex >= deck.length){
            safeIndex = 0;
        }
    const currentCard = deck[safeIndex];

    const next = () =>{
        setIsFlipped(false);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % deck.length);
    }

    const checkboxChange = (e) => {
            const isChecked = e.target.checked;
            console.log(`Karta "${currentCard.word}" ukończona:`, isChecked);

            const updateDeck = deck.map((card) => {
                if(card.id === currentCard.id){
                    return { ...card, completed: isChecked };
                }
                return card;
            });
            if(updateDeck){
                setDeck(updateDeck);
                localStorage.setItem("userDeck", JSON.stringify(updateDeck));
            }
        }
    
    return(
        <div className="page-card">
            <h1 className="page-title">Tryb nauki</h1>
            <p className="page-text">Karta {currentIndex + 1} z {deck.length}</p>

            <div className="flashcard-box" onClick={() => setIsFlipped(!isFlipped)}>
                <h3 className="flashcard-word">{currentCard.word}</h3>
                
                {isFlipped ? (
                    <div>
                        <p className="page-text"><strong>Definicja:</strong> {currentCard.definition}</p>
                        {currentCard.note && (
                            <p className="page-text"><strong>Twój przypis:</strong> {currentCard.note}</p>
                        )}
                    </div>
                ) : (
                    <p className="page-text">(Kliknij, aby odkryć)</p>
                )}
            </div>

            <div className="checkbox-label">
                <label>
                    <input type="checkbox" checked={currentCard.completed || false} onChange={checkboxChange}/>
                    - ukończone
                </label>
            </div>

            <button className="next-btn" onClick={next}>
                Następna karta
            </button>
        </div>
    )
}
export default LearningMode;