export function SignOutButton() {
  return (
    <form action="/auth/logout" method="post">
      <button className="topbar-access" type="submit">Sign out</button>
    </form>
  );
}
