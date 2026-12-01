import { useAuthentication } from './authentication';

export function Page2() {
  const [username] = useAuthentication();
  return (
    <>
      <h2>Page 2</h2>
      <p>Hello {username}</p>
    </>
  );
}
