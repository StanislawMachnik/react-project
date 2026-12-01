import { useRef } from 'react';
function Search(){
    const inputRef = useRef();

    const submit = (e) => {
        e.preventDefault();
        console.log("Szukane słowo:", inputRef.current.value);
        //szukanie w api
    };

    return (
        <div>
            <h2>Wyszukiwarka słów</h2>
            <form onSubmit={submit}>
                <input type="text" placeholder="Wpisz słowo po angielsku..." ref={inputRef}/>
                <button type="submit">Szukaj</button>
            </form>
        </div>
    );
}
export default Search;