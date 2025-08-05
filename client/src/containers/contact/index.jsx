import {
  ContactWrapper,
  Title,
  Form,
  Input,
  Textarea,
  Button,
  Info,
  InfoItem,
} from "./styled";

import { useContactForm } from "../../assets/resolvers/contact";
import axios from "axios";

export const Contact = () => {
  const { formData, errors, handleChange, handleSubmit } = useContactForm();

  async function send_mail(formData) {
    try {
      const response = await axios.post("http://localhost:3001/mail/contact", {
        to: "mirzaxanyankaren70@gmail.com",
        subject: `New message from ${formData.name}`,
        text: `Email: ${formData.email}\n\nMessage:\n${formData.message}`,
      });

      if (response.status === 200) {
        alert("Email was sent successfully ✅");
      }
    } catch (error) {
      console.error("Email send error:", error);
      alert("❌ Sending failed. Try again later.");
    }
  }

  return (
    <ContactWrapper>
      <Title>Կապ մեզ հետ</Title>

      <Info>
        <InfoItem>📍 Հասցե: Էջմիածին, Հայաստան</InfoItem>
        <InfoItem>📞 Հեռախոս: +374 77 234040</InfoItem>
        <InfoItem>✉️ Էլ. հասցե: mirzaxanyankaren70@gmail.com</InfoItem>
      </Info>

      <Form onSubmit={handleSubmit(send_mail)}>
        <Input
          type="text"
          name="name"
          placeholder="Ձեր անունը"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}

        <Input
          type="email"
          name="email"
          placeholder="Էլ․ հասցե"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}

        <Textarea
          rows="5"
          name="message"
          placeholder="Ձեր հաղորդագրությունը"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <div style={{ color: "red" }}>{errors.message}</div>}

        <Button type="submit">Ուղարկել</Button>
      </Form>
    </ContactWrapper>
  );
};
