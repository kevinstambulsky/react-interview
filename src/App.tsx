import TodoPage from "./pages/TodoPage";
import logoUrl from "./assets/logo.png";

export default function App() {
  return (
    <>
      {/* Navbar with logo */}
      <header className="navbar">
        <div className="navbar-left">
          <img src={logoUrl} alt="Logo" className="logo" />
          <span className="brand">Todo Manager</span>
        </div>
      </header>

      <main>
        <TodoPage />
      </main>
    </>
  );
}
