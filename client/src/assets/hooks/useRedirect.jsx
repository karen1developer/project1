// src/assets/hooks/useRedirectIfAuthenticated.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const useRedirectIfAuthenticated = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:3001/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const role = res.data.role;
        if (role === "customer") {
          navigate("/profile/customer");
        } else if (role === "seller") {
          navigate("/profile/seller");
        }
      } catch (err) {
        // Token might be invalid – do nothing
      }
    };

    checkAuth();
  }, []);
};
