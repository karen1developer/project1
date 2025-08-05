import { useState } from "react";
import { toast } from "react-toastify";

export const useContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) toast.error("Անունը պարտադիր է։");
    if (!formData.email.trim()) {
      toast.error("Էլ․ հասցեն պարտադիր է։");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Սխալ էլ․ հասցե։");
    }
    if (!formData.message.trim()) toast.error("Հաղորդագրությունը պարտադիր է");

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (onSuccess) => (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onSuccess(formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return {
    formData,
    errors,
    handleChange,
    handleSubmit,
  };
};
