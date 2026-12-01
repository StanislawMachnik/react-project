import { Link, useRouteError } from 'react-router';

function ErrorElement() {
  const error = useRouteError();

  return (
    <div>
      <h1>Coś poszło nie tak.</h1>
      <p>{error?.statusText || error?.message || 'Nie znaleziono strony.'}</p>
      <Link to="/">Wróć na stronę główną</Link>
    </div>
  );
}
export default ErrorElement;