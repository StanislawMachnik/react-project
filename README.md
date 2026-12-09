# Fiszki - aplikacja do nauki angielskich słówek

Aplikacja internetowa typu SPA napisana w React umożliwiająca wyszukiwanie angielskich słówek, budowanie własnej talii fiszek z notatkami oraz naukę z monitorowaniem postępów. Dane talii i postępów są zapisywane lokalnie w przeglądarce użytkownika.

## Funkcjonalności
* **Wyszukiwarka słów (`Search.jsx`):** pobieranie definicji, fonetyki oraz części mowy z zewnętrznego API, walidacja pustych zapytań, stan ładowania i obsługa błędów
  
  ![Wyszukiwarka słów i wynik z API](./docs/szukanie.png)

  * `submit` &rarr;
  * `addDeck` &rarr;
<br>

* **Zarządzanie talią (`Deck.jsx`):** dodawanie fiszek bez duplikatów, dodawanie i zapisywanie własnych przypisów oraz usuwanie kart

  ![Talia użytkownika z własnym przypisem](./docs/talia.png)

  * `deleteCard (id)` &rarr;
  * `noteChange(id, value)` &rarr;
  * `saveNote(id)` &rarr;
<br>

* **Tryb nauki (`LearningMode.jsx`):** odkrywanie definicji i przypisu po kliknięciu karty, przechodzenie między fiszkami oraz oznaczanie ich jako ukończone

  ![Tryb nauki](./docs/tryb_nauki.png)

  * `next()` &rarr;
  * `checkboxChange` &rarr;
  * Odwracanie karty (`onClick na .flashcard-box`) &rarr;
<br>

* **Profil i statystyki (`Profile.jsx`):** podgląd liczby ukończonych i nieukończonych fiszek dla zalogowanego użytkownika

  ![Profil użytkownika i statystyki](./docs/profil.png)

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

## Schemat komponentów

## Co było najtrudniejsze i zostało rozwiązane?
  * **Spójność danych w trybie nauki** &rarr; zmiana statusu ukończenia fiszki została oparta na `card.id`,dzięki czemu aktualizacja zawsze trafia w odpowiedni obiekt w `deck` i `localStorage`

## Znane błędy i ograniczenia
  * **Zależność od zewnętrznego proxy CORS** &rarr; jeśli  `dictionaryapi.dev` chwilowo nie odpowiada lub nałoży limit zapytań wyszukiwarka zwróci błąd połączenia

## Plany na przyszłość
  * Dodanie opcjonalnego losowania kolejności fiszek (oraz przycisku ponownego tasowania) w `LearningMode`

## Instalacja i uruchomienie
  **1. Sklonuj repozytorium i wejdź do katalogu projektu:**
   ```bash
    git clone <adres-repozytorium>
    cd <nazwa-folderu>
   ```

   **2. Zainstaluj wymagane zależności**
   ```bash
    npm install
   ```

   **3. Otwórz w przeglądarce adres wyświetlony w terminalu**
  