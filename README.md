# Fiszki - aplikacja do nauki angielskich słówek

Aplikacja internetowa typu SPA napisana w React umożliwiająca wyszukiwanie angielskich słówek, budowanie własnej talii fiszek z notatkami oraz naukę z monitorowaniem postępów. Dane talii i postępów są zapisywane lokalnie w przeglądarce użytkownika.

## Funkcjonalności
* **Wyszukiwarka słów (`Search.jsx`):** pobieranie definicji, fonetyki oraz części mowy z zewnętrznego API, walidacja pustych zapytań, stan ładowania i obsługa błędów
  
  ![Wyszukiwarka słów i wynik z API](src/docs/szukanie.png)

  * `submit` &rarr; Pobiera wpisane słowo (`inputRef.current.value.trim()`), przerywa działanie przy pustym ciągu, uruchamia stan ładowania (`setIsLoading(true)`) i czyści wcześniejsze wyniki/komunikaty. Następnie wysyła zapytanie fetch do API słownikowego, sprawdza `response.ok`, parsuje JSON-a i zapisuje wynik w `wordData`. W razie błędu wyświetla komunikat w `alert(...)`, a w finally zawsze wyłącza stan ładowania.
  <br>
  
  * `addDeck` &rarr; Najpierw sprawdza czy użytkownik jest zalogowany (`isLoggedIn`) i czy istnieje `wordData`. Chroni przed duplikatami (`deck.some(card => card.id === wordData.word)`), buduje nowy obiekt fiszki (`id, word, definition`), aktualizuje stan `deck` i zapisuje zmienioną tablicę w localStorage pod kluczem `"userDeck"`.
<br>

* **Zarządzanie talią (`Deck.jsx`):** dodawanie fiszek bez duplikatów, dodawanie i zapisywanie własnych przypisów oraz usuwanie kart

  ![Talia użytkownika z własnym przypisem](src/docs/talia.png)

  * `deleteCard (id)` &rarr; Usuwa z talii fiszkę o wskazanym `id` za pomocą `deck.filter(card => card.id !== id)`, odświeża stan `dec`k oraz synchronizuje zapis w `localStorage`.
  <br>

  * `noteChange(id, value)` &rarr; Zapisuje w lokalnym stanie `noteInput` aktualnie wpisywany tekst przypisu dla konkretnej fiszki (`[id]: value`), nie modyfikując jeszcze głównej talii przed kliknięciem zapisu.
  <br>
  
  * `saveNote(id)` &rarr; Zatwierdza przypis dla wybranej fiszki. Przechodzi po `deck` metodą `.map(...)`, przypisuje do karty o danym id wartość z `noteInput[id]` (lub zachowuje dotychczasową notatkę), zapisuje   wynik w `deck` i `localStorage`, a na koniec wyświetla potwierdzenie.
  <br>

* **Tryb nauki (`LearningMode.jsx`):** odkrywanie definicji i przypisu po kliknięciu karty, przechodzenie między fiszkami oraz oznaczanie ich jako ukończone

  ![Tryb nauki](src/docs/tryb_nauki.png)

  * `next()` &rarr; Przełącza widok na następną fiszkę w talii (`(prevIndex + 1) % deck.length`) i resetuje odwrócenie karty (`setIsFlipped(false)`), aby kolejne słowo zaczynało od strony frontowej.
  <br>
  
  * `checkboxChange` &rarr; Oznacza aktualną kartę jako ukończoną\nieukończoną (`e.target.checked`). Dopasowuje fiszkę po `card.id === currentCard.id`, aktualizuje pole `completed` i zapisuje nowy stan w `deck` oraz w `localStorage`.
  <br>
  
  * Odwracanie karty (`onClick na .flashcard-box`) &rarr; Przełącza stan `isFlipped` i odsłania definicję oraz ewentualny przypis użytkownika

* **Profil i statystyki (`Profile.jsx`):** podgląd liczby ukończonych i nieukończonych fiszek dla zalogowanego użytkownika

  ![Profil użytkownika i statystyki](src/docs/profil.png)

  * Logika zliczania : filtruje tablicę `deck` po `card.completed`
<br>

* **Trwałość danych i responsywność:** zapis talii w `localStorage` oraz ciemny motyw z układem dopasowanym do mniejszych ekranów.

  * `toggleClick()` w `Navigation.jsx` &rarr; wywołuje funkcję przełączającą stan logowania
  * `toggleLogin()` w `App.jsx` &rarr; przełącza wartość `isLoggedIn` (true / false) co steruje dostępem do talii, trybu nauki, profilu oraz wyświetlaniem licznika fiszek w nawigacji

## Konfiguracja
  Aplikacja nie wymaga klucza API. Korzysta z publicznego Free Dictionary API oraz pamięci przeglądarki `localStorage` do przechowywania talii użytkownika.

## Biblioteki i uzasadnienie ich użycia
  * **React** &rarr; budowa interfejsu opartego na komponentach oraz zarządzanie stanem (`useState` i `useRef`)
  * **React Router** &rarr; obsługa nawigacji SPA między widokami, aktywnych ścieżek, przekierowań i obsługi błędów routingu

## Struktura projektu
  ```text
    src/
    |-> components/
    |   |- Navigation.jsx
    |   |- Search.jsx 
    |   |- Deck.jsx
    |   |- LearningMode.jsx
    |   |- Profile.jsx 
    |-> docs/ 
    |   |- json.png
    |   |- profil.png
    |   |- szukanie.png
    |   |- talia.png
    |   |- terminal.png
    |   |- tryb_nauki.png
    |-> App.jsx
    |-> ErrorElement.jsx
    |-> index.css
    |-> main.jsx
  ```
## Schemat komponentów
  ```text
    App.jsx (isLoggedIn, deck, setDeck)
    |-> Navigation.jsx (isLoggedIn, onToggleLogin, flashcardCount)
    |-> Search.jsx (isLoggedIn, deck, setDeck)
    |-> Deck.jsx (deck, setDeck, isLoggedIn)
    |-> LearningMode.jsx (isLoggedIn, deck, setDeck)
    |-> Profile (isLoggedIn, deck)
  ```

## Struktura obiektu fiszki w `localStorage`
  * **Model obiektu**
    * `id` &rarr; unikalny identyfikator
    * `word` &rarr; słowo pobrane z API wyświetlane na karcie
    * `definition` &rarr; definicja pobrana z API lub `"Brak definicji"`
    * `note` &rarr; własny przypis uzytkownika dodany w `Deck.jsx`, domyślnie `""`
    * `completed` &rarr; wartość logiczna oznaczająca czy karta została ukończona w `LearningMode.jsx`
    <br>
    
    ![Struktura obiektu](src/docs/json.png)

## Informacja o logowaniu
  * Logowanie działa tu w formie przełącznika stanu (`isLoggedIn`) bez zewnętrznego serwera i haseł

## Co było najtrudniejsze i zostało rozwiązane?
  * **Spójność danych w trybie nauki** &rarr; zmiana statusu ukończenia fiszki została oparta na `card.id`,dzięki czemu aktualizacja zawsze trafia w odpowiedni obiekt w `deck` i `localStorage`

## Znane błędy i ograniczenia
  * **Zależność od zewnętrznego proxy CORS** &rarr; jeśli  `dictionaryapi.dev` chwilowo nie odpowiada lub nałoży limit zapytań wyszukiwarka zwróci błąd połączenia

## Plany na przyszłość
  * Dodanie opcjonalnego losowania kolejności fiszek (oraz przycisku ponownego tasowania) w `LearningMode`

## Instalacja i uruchomienie
  **1. Sklonuj repozytorium i wejdź do katalogu projektu:**
   ```bash
    git clone https://github.com/StanislawMachnik/react-project.git
    cd react-project
   ```

   **2. Zainstaluj wymagane zależności**
   ```bash
    npm install
   ```

   **3. Otwórz w przeglądarce adres wyświetlony w terminalu**
  ```bash
    npm run dev
  ```
  ![Przykładowy adres](src/docs/terminal.png)
