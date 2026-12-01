import { useRef, useState } from 'react';
function Search(){
    const inputRef = useRef();
    const [wordData, setWordData] = useState(null);

    const submit = async (e) => {
        e.preventDefault();
        
        const searchedWord = inputRef.current.value;
        if(!searchedWord.trim()){
            return
        }

        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchedWord}`);
        const data = await response.json();

        console.log(data)
        setWordData(data[0])
    };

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
                </div>
            )}
        </div>
        //dopisanie wyjątku gdy pole jest puste lub nie ma takiego słowa
    );
}
export default Search;