import { useEffect, useState } from "react";
import axios from "axios";
import {
  SettingsWrapper,
  SettingsTitle,
  FormGroup,
  Label,
  Input,
  SaveButton,
  SuccessMessage,
  ErrorMessage,
} from "./styled";

export const Settings = ({ setUser }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch user data when component mounts
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:3001/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setFormData({
          name: res.data.name || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
        });
      } catch (err) {
        console.error("Failed to load profile:", err);
        setError("Չհաջողվեց բեռնել տվյալները։");
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return;

    setLoading(true);

    try {
      await axios.put(
        "http://localhost:3001/auth/changeUserItems",
        { ...formData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser((prevUser) => ({
        ...prevUser,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      }));


      setSuccess(true);
      setError("");
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(
        "Error updating profile:",
        err.response?.data || err.message
      );
      setError("Չհաջողվեց թարմացնել տվյալները։");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SettingsWrapper>
      <SettingsTitle>Կարգավորումներ</SettingsTitle>
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Անուն</Label>
          <Input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Էլ․ հասցե</Label>
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Հեռախոսահամար</Label>
          <Input
            name="phone"
            type="text"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </FormGroup>

        <SaveButton type="submit" disabled={loading}>
          {loading ? "Պահպանում է..." : "Պահպանել Փոփոխությունները"}
        </SaveButton>

        {success && (
          <SuccessMessage>Տվյալները հաջողությամբ թարմացվեցին։</SuccessMessage>
        )}
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </form>
    </SettingsWrapper>
  );
};
