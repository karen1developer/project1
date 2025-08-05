import {
  RegistrationWrapper,
  RegistrationCard,
  Title,
  Input,
  Button,
  MyLink,
  MyP,
} from "./styled";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import { useAuthCheck } from "../../assets/hooks/useAuth";
import { useRedirectIfAuthenticated } from "../../assets/hooks/useRedirect";
import * as yup from "yup";

export const schema_of_sign_in = yup.object().shape({
  name: yup
    .string()
    .required("Անունը պարտադիր է։")
    .min(2, "Անունը շատ կարճ է։"),
  email: yup
    .string()
    .required("Էլ․ հասցեն պարտադիր է։")
    .email("Էլ․ հասցեն անվավեր է։"),
  phone: yup
    .string()
    .required("Հեռախոսահամարը պարտադիր է։")
    .matches(/^(\+374|0)[0-9]{8}$/, "Հեռախոսահամարը անվավեր է։"),
  password: yup
    .string()
    .required("Գաղտնաբառը պարտադիր է։")
    .min(6, "Գաղտնաբառը պետք է գոնե 6 նիշ լինի։"),
  role: yup
    .string()
    .oneOf(["customer", "seller"], "Ընտրեք ճիշտ դեր։")
    .required("Դերը պարտադիր է։"),
});

export const Registration = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema_of_sign_in),
  });

  const navigate = useNavigate();

  useRedirectIfAuthenticated();

  const response = useAuthCheck();
  useEffect(() => {
    if (response.user !== null) {
      if (response.user.role === "customer") {
        navigate("/profile/customer");
      } else {
        navigate("/profile/seller");
      }
    }
  }, []);

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3001/auth/register",
        data
      );

      toast.success(
        "Գրանցումը հաջող է։ Ստուգեք Ձեր էլ․ հասցեն՝ հաստատման համար։"
      );
      navigate("/verify-email");
    } catch (err) {
      console.log(err);

      toast.error(err.response?.data?.message || "Սխալ եղավ");
    }
  };

  const onError = (errors) => {
    Object.values(errors).forEach((error) => {
      toast.error(error.message);
    });
  };

  const onEror = (errors) => {
    Object.entries(errors).forEach(([key, error]) => {
      if (key === "phone") {
        toast.warn(error.message);
      } else {
        toast.error(error.message);
      }
    });
  };

  return (
    <RegistrationWrapper>
      <RegistrationCard onSubmit={handleSubmit(onSubmit, onError, onEror)}>
        <Title>Գրանցում</Title>
        <Input
          type="text"
          placeholder="Անուն"
          {...register("name")}
          hasError={!!errors.name}
        />
        <Input
          type="email"
          placeholder="Էլ․ հասցե"
          {...register("email")}
          hasError={!!errors.email}
        />
        <Input
          type="tel"
          placeholder="Հեռախոսահամար"
          {...register("phone")}
          hasError={!!errors.phone}
        />
        <Input
          type="password"
          placeholder="Գաղտնաբառ"
          {...register("password")}
          hasError={!!errors.password}
        />

        <select
          {...register("role")}
          style={{
            border: errors.role ? "1px solid red" : "1px solid #ccc",
            padding: "10px",
            borderRadius: "5px",
            marginTop: "10px",
            width: "100%",
          }}
        >
          <option value="customer">Գնորդ</option>
          <option value="seller">Վաճառող</option>
        </select>

        <MyP>
          <MyLink to={"/sign-in"}>Արդեն ունե՞ք էջ։ Մուտք</MyLink>
        </MyP>
        <Button>Գրանցվել</Button>
      </RegistrationCard>
    </RegistrationWrapper>
  );
};
