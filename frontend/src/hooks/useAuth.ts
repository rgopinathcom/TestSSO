import { useEffect, useState } from "react";
import { checkAuth } from "../services/api";

export const useAuth = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth().then((res) => {
      if (res.status === 401) {
        window.location.href = "http://localhost:5000/auth/login";
      } else {
        setLoading(false);
      }
    });
  }, []);

  return { loading };
};
