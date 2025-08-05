import { useState } from "react";
import axios from "axios";

import {
  FormWrapper,
  Input,
  Textarea,
  Label,
  Button,
  Field,
  Message,
} from "./styled";

export const NewProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: "",
    category: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

const handleChange = (e) => {
  if (e.target.type === "file") {
    setFormData({ ...formData, [e.target.name]: e.target.files[0] }); // ✅ use File object
  } else {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      setMsg("Մուտք գործելը պարտադիր է:");
      setLoading(false);
      return;
    }

    try {
      const formData2 = new FormData();
      formData2.append("name", formData.name);
      formData2.append("price", formData.price);
      formData2.append("category", formData.category);
      formData2.append("description", formData.description);
      formData2.append("image", formData.image); 

      const token = localStorage.getItem("token");

      await axios.post("http://localhost:3001/seller/add_product", formData2, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMsg("✅ Ապրանքը հաջողությամբ ավելացվեց:");
      setFormData({
        name: "",
        price: "",
        image: "",
        category: "",
        description: "",
      });
    } catch (error) {
      console.error(error);
      setMsg("❌ Սխալ տեղի ունեցավ:");
    }

    setLoading(false);
  };

  return (
    <FormWrapper>
      <h2>Ավելացնել նոր ապրանք</h2>
      <form onSubmit={handleSubmit}>
        <Field>
          <Label>Անվանում</Label>
          <Input
            name="name"
            type="text"
            placeholder="Օր.՝ Սուրճի բաժակ"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </Field>

        <Field>
          <Label>Գին (դրամ)</Label>
          <Input
            name="price"
            type="number"
            placeholder="Օր.՝ 2500"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </Field>

        <Field>
          <Label>Նկարի հղում (URL)</Label>
          <Input
            name="image"
            type="file"
            placeholder="Օր.՝ https://image.jpg"
            onChange={handleChange}
            required
          />
        </Field>

        <Field>
          <Label>Կատեգորիա</Label>
          <Input
            name="category"
            type="text"
            placeholder="Օր.՝ Խոհանոց"
            value={formData.category}
            onChange={handleChange}
          />
        </Field>

        <Field>
          <Label>Նկարագրություն</Label>
          <Textarea
            name="description"
            rows="4"
            placeholder="Ապրանքի մանրամասներ..."
            value={formData.description}
            onChange={handleChange}
          />
        </Field>

        <Button type="submit" disabled={loading}>
          {loading ? "Ուղարկվում է..." : "Ավելացնել ապրանք"}
        </Button>

        {msg && <Message error={msg.includes("❌")}>{msg}</Message>}
      </form>
    </FormWrapper>
  );
};
