import { useEffect, useState } from "react";
import axios from "axios";

import {
  SettingsWrapper,
  Field,
  Label,
  Input,
  Button,
  Message,
  ErrorText,
} from "./styled";
import { toast } from "react-toastify";

export const Settings = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{6,15}$/;

    if (!emailRegex.test(formData.email)) {
      toast.error("Մուտքագրեք վավեր էլ․ հասցե։");
      
    }

    if (formData.phone && !phoneRegex.test(formData.phone)) {
      toast.error("Հեռախոսահամարը պետք է պարունակի միայն թվեր և `+` նշան։");
    }

    if (!formData.fullName.trim()) {
      toast.error("Անուն Ազգանունը պարտադիր է։");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!validate()) return;

    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      setMsg("Մուտք գործելը պարտադիր է:");
      setLoading(false);
      return;
    }

    try {
      await axios.put(
        "http://localhost:3002/user/update",
        { ...formData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMsg("✅ Տվյալները հաջողությամբ թարմացվեցին։");
    } catch (err) {
      console.error(err);
      setMsg("❌ Սխալ տեղի ունեցավ տվյալների թարմացման ժամանակ։");
    }

    setLoading(false);
  };

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMsg("Մուտք գործելը պարտադիր է:");
      return;
    }

    try {
      const res = await axios.get("http://localhost:3002/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setFormData({
        fullName: res.data.fullName || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      });
    } catch (err) {
      console.error(err);
      setMsg("❌ Սխալ տեղի ունեցավ տվյալները ստանալու ընթացքում։");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <SettingsWrapper>
      <h2>Կարգավորումներ</h2>
      <form onSubmit={handleSubmit}>
        <Field>
          <Label>Անուն Ազգանուն</Label>
          <Input
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Օր.՝ Կարեն Միրզախանյան"
          />
          {errors.fullName && <ErrorText>{errors.fullName}</ErrorText>}
        </Field>

        <Field>
          <Label>Էլ․ հասցե</Label>
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Օր.՝ karen@example.com"
          />
          {errors.email && <ErrorText>{errors.email}</ErrorText>}
        </Field>

        <Field>
          <Label>Հեռախոսահամար</Label>
          <Input
            name="phone"
            type="text"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Օր.՝ +37477123456"
          />
          {errors.phone && <ErrorText>{errors.phone}</ErrorText>}
        </Field>

        <Button type="submit" disabled={loading}>
          {loading ? "Թարմացվում է..." : "Պահպանել փոփոխությունները"}
        </Button>

        {msg && <Message error={msg.includes("❌")}>{msg}</Message>}
      </form>
    </SettingsWrapper>
  );
};
