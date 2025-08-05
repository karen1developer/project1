import { useEffect, useState } from "react";
import axios from "axios"; // your axios withCredentials=true

export const useAuthCheck = () => {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("http://localhost:3001/auth/me", {
          withCredentials: true, // VERY IMPORTANT to send cookies
        });
        console.log(res);

        setUser(res.data.user);
      } catch (err) {
        console.log("okokok");

        setUser(null); // not logged in
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, []);

  return { user, authChecked };
};
