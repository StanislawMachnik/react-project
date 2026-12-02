import { useState } from 'react'

function LearningMode( {isLoggedIn, deck, setDeck} ){
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false);

    if(!isLoggedIn){
        return(
            <div>
                <h2>Tryb nauki</h2>
                <p>Musisz być zalogowany aby rozpocząć naukę</p>
            </div>
        );
    }

    if(!deck || deck.length === 0){
        return (
            <div>
                <h2>Tryb nauki</h2>
                <p>Twoja talia jest pusta, dodaj coś aby rozpocząć naukę</p>
            </div>
        );
    }

    const currentCard = deck[currentIndex];

    const next = () =>{
        setIsFlipped(false);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % deck.length);
    }

    const checkboxChange = (e) => {
            const isChecked = e.target.checked;
            console.log(`Karta "${currentCard.word}" ukończona:`, isChecked);

            const updateDeck = deck.map((card, index) => {
                if(index === currentIndex){
                    return { ...card, completed: isChecked };
                }
                return card;
            });

            setDeck(updateDeck);
            localStorage.setItem("userDeck", JSON.stringify(updatedDeck));
        }
    
    return(
        <div>
            <h2>Tryb nauki</h2>
            <p>Karta {currentIndex + 1} z {deck.length}</p>

            <div onClick={() => setIsFlipped(!isFlipped)}>
                <h3>{currentCard.word}</h3>
                
                {isFlipped ? (
                    <div>
                        <p><strong>Definicja:</strong> {currentCard.definition}</p>
                        {currentCard.note && (
                            <p><strong>Twój przypis:</strong> {currentCard.note}</p>
                        )}
                    </div>
                ) : (
                    <p>(Kliknij, aby odkryć)</p>
                )}
            </div>

            <div>
                <label>
                    <input type="checkbox" checked={currentCard.completed || false} onChange={checkboxChange}/>
                    - ukończone
                </label>
            </div>

            <button onClick={next}>
                Następna karta
            </button>
        </div>
    )
}
export default LearningMode;