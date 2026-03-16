import { useAuth } from "./context/AuthContext";
import Login from "./src/pages/Login";
import Dashboard from "./src/pages/Dashboard";

function App() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "white" }}>
        در حال بارگذاری...
      </div>
    );
  }

  return (
    <div
      className="app"
      style={{ color: "white", minHeight: "100vh", backgroundColor: "#242424" }}
    >
      {user ? (
        <div>
          <header
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "20px",
              background: "#333",
            }}
          >
            <span>خوش آمدید: {user.email}</span>
            <button
              onClick={logout}
              style={{
                color: "white",
                backgroundColor: "red",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              خروج
            </button>
          </header>
          <Dashboard />
        </div>
      ) : (
        <Login />
      )}
    </div>
  );
}

export default App;
