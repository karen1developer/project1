// pages/VerifyEmail.jsx
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Input, Button } from "./styled";

export const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const autoToken = searchParams.get("token");

  useEffect(() => {
    if (autoToken) {
      verify(autoToken);
    }
  }, [autoToken]);

  const verify = async (tkn) => {
    try {
      const res = await axios.post("http://localhost:3001/auth/verify-email", { token: tkn });
      toast.success("Հաստատումը հաջող է։ Կարող եք մուտք գործել։");
      navigate("/sign-in");
    } catch (err) {
      toast.error(err.response?.data?.message || "Սխալ եղավ հաստատման ժամանակ");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    verify(token);
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "2rem" }}>
      <h2>Հաստատել Էլ․ Հասցեն</h2>
      <Input
        placeholder="Մուտքագրեք հաստատման կոդը"
        value={token}
        onChange={(e) => setToken(e.target.value)}
      />
      <Button type="submit">Հաստատել</Button>
    </form>
  );
};
