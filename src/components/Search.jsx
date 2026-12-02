import { useRef, useState } from 'react';
function Search({isLoggedIn, deck, setDeck}){
    const inputRef = useRef();
    const [wordData, setWordData] = useState(null);
    const [message, setMessage] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        
        const searchedWord = inputRef.current.value;
        if(!searchedWord.trim()){
            return;
        }

        setWordData(null);
        setMessage("");

        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchedWord}`);

        if(!response.ok){
            setMessage("Nie znaleziono takiego słowa!");
            return;
        }

        const data = await response.json();

        console.log(data);
        setWordData(data[0]);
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

        const newCard = {
            id: wordData.word,
            word: wordData.word,
            definition: wordData.meanings[0]?.definitions[0]?.definition || "Brak definicji"
        }

        const updateDeck = [...deck, newCard];
        setDeck(updateDeck);
        localStorage.setItem("userDeck", JSON.stringify(updateDeck));
        alert(`Dodano "${wordData.word}" do talii`);
    }

    return (
        <div>
            <h2>Wyszukiwarka słów</h2>
            <form onSubmit={submit}>
                <input type="text" placeholder="Wpisz słowo po angielsku..." ref={inputRef}/>
                <button type="submit">Szukaj</button>
            </form>

            {wordData && (
                <div>
                    <p><strong>{wordData.word}</strong> {wordData.phonetic}</p>

                    <h4>Znaczenia:</h4>
                    {wordData.meanings.map((meaning, index) => (
                        <div key={index}>
                            <p><strong>{meaning.partOfSpeech}:</strong> {meaning.definitions[0].definition}</p>
                        </div>
                    ))}

                    <button onClick={addDeck} style={{ marginTop: "5vh"}}>
                        Dodaj do mojej talii
                    </button>
                </div>
            )}
        </div>
    );
}
export default Search;