import { useRef, useState } from 'react';
function Search({isLoggedIn, deck, setDeck}){
    const inputRef = useRef();
    const [wordData, setWordData] = useState(null);
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const timeRef = useRef(0);

    const submit = async (e) => {
        e.preventDefault();
        
        if(isLoading){
            return;
        }

        const searchedWord = inputRef.current.value.trim();
        if (!searchedWord) {
            return;
        }
        
        const now = Date.now();
        const requestTime = now - timeRef.current;

        if(requestTime < 1000){
            return;
        }

        timeRef.current = now;

        setIsLoading(true);
        setWordData(null);
        setMessage("");

        try {
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchedWord}`);

            if (!response.ok) {
                const errorNotFound = 'Nie znaleziono takiego słowa!';
                setMessage(errorNotFound);
                alert(errorNotFound);
                return;
            }

            const data = await response.json();
            setWordData(data[0]);
        } 
        catch (error) {
            const errorConnection = 'Błąd połączenia z siecią lub CORS';
            setMessage(errorConnection);
            alert(errorConnection);
        } 
        finally {
            setIsLoading(false); 
        }
    };

    const addDeck = () => {
        if(!isLoggedIn){
            alert("Musisz być zalogowany aby dodać fiszkę do talii!");
            return;
        }
        
        if(!wordData){
            return;
        }

        const isInDeck = deck.some(card => card.id === wordData.word);
        if (isInDeck) {
            alert(`"${wordData.word}" jest już w twojej talii`);
            return;
        }

        let definition = 'Brak definicji';

        if(wordData.meanings && wordData.meanings[0]){
            const newMeaning = wordData.meanings[0];

            if(newMeaning.definitions && newMeaning.definitions[0]){
                const newDefinition = newMeaning.definitions[0];

                if(newDefinition.definition){
                    definition = newDefinition.definition;
                }
            }
        }

        const newCard = {id: wordData.word, word: wordData.word, definition: definition, note: "", completed: false}
        
        if(newCard.word){
            const updateDeck = [...deck, newCard];
            setDeck(updateDeck);

            localStorage.setItem("userDeck", JSON.stringify(updateDeck));
            alert(`Dodano "${wordData.word}" do talii`);
        }
    }

    return (
        <div className="page-card">
            <h1>Wyszukiwarka słów</h1>
            <form onSubmit={submit} className="search-form">
                <input type="text" className="text-input" placeholder="Wpisz słowo po angielsku..." ref={inputRef} disabled={isLoading}/>
                <button type="submit" className="next-btn" disabled={isLoading}>
                    {isLoading ? "Ładowanie..." : "Szukaj"}
                </button>
            </form>

            {wordData && (
                <div className="search-result-container">
                    <p className="page-text"><strong>{wordData.word}</strong> {wordData.phonetic}</p>

                    <h4>Znaczenia:</h4>
                    {wordData.meanings.map((meaning, index) => (
                        <div key={index} className="meaning-container">
                            <p className="page-text"><strong>{meaning.partOfSpeech}:</strong> {meaning.definitions[0].definition}</p>
                        </div>
                    ))}

                    <button onClick={addDeck} className="primary-btn full-width-btn">
                        Dodaj do mojej talii
                    </button>
                </div>
            )}
        </div>
    );
}
export default Search;