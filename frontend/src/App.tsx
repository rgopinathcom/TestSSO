import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Unauthorized from "./pages/Unauthorized";
import ErrorPage from "./pages/Error";
import { checkAuth, login } from "./services/api";

function App() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    checkAuth()
      .then(async (res) => {
        if (res.status === 401) {
          login();
        } else {
          setAuthorized(true);
        }
      })
      .catch(() => {
        window.location.href = "/error";
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      {authorized ? (
        <Route path="/" element={<Dashboard />} />
      ) : (
        <Route path="/" element={<Unauthorized />} />
      )}
      <Route path="/error" element={<ErrorPage />} />
    </Routes>
  );
}

export default App;
