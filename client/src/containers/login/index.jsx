import {
  RegistrationWrapper,
  RegistrationCard,
  Title,
  Input,
  Button,
  MyP,
  MyLink,
} from "./styled";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema_of_sign_in } from "../../assets/resolvers";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useRedirectIfAuthenticated } from "../../assets/hooks/useRedirect";

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema_of_sign_in),
  });

  const navigate = useNavigate();

  useRedirectIfAuthenticated();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3001/auth/login",
        data
      );
      console.log(response);
      localStorage.setItem("token", response.data.token);
      toast.success("Մուտքը հաջող է");

      if (response.data.user.role === "customer") {
        navigate("/profile/customer");
      } else {
        navigate("/profile/seller");
      }
    } catch (err) {
      if(err.status === 403){
        navigate('/verify-email')
      }
      console.log(err);
      
      toast.error(err.response?.data?.message || "Սխալ եղավ");
    }
  };

  const onError = (errors) => {
    console.log(errors, 'swfsrf');
    
    Object.values(errors).forEach((error) => {
      toast.error(error.message);
    });
    
  };

  return (
    <RegistrationWrapper>
      <RegistrationCard onSubmit={handleSubmit(onSubmit, onError)}>
        <Title>Մուտք</Title>
        <Input
          type="email"
          placeholder="Էլ․ հասցե"
          {...register("email")}
          hasError={!!errors.email}
        />
        <Input
          type="password"
          placeholder="Գաղտնաբառ"
          {...register("password")}
          hasError={!!errors.password}
        />
        <MyP>
          <MyLink to={"/sign-up"}>Դեռ չունե՞ք էջ։ Գրանցվել</MyLink>
        </MyP>
        <Button type="submit">Մուտք</Button>
      </RegistrationCard>
    </RegistrationWrapper>
  );
};
