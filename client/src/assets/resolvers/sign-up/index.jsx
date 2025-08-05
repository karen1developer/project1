import * as yup from "yup";

const simplePasswords = [
  "123456",
  "12345678",
  "123456789",
  "111111",
  "000000",
  "123123",
  "abcdef",
  "password",
  "qwerty",
  "123321",
  "654321",
];

export const schema_of_sign_up = yup.object().shape({
  name: yup
    .string()
    .required("Լրացրեք անուն դաշտը")
    .min(2, "Անունը պետք է լինի առնվազն 2 նիշ"),

  email: yup
    .string()
    .required("Լրացրեք էլ․ հասցեի դաշտը")
    .email("Մուտքագրեք վավեր էլ․ հասցե"),

  password: yup
    .string()
    .required("Լրացրեք գաղտնաբառի դաշտը")
    .min(6, "Գաղտնաբառը պետք է լինի առնվազն 6 նիշ")
    .test(
      "not-simple-password",
      "Գաղտնաբառը շատ պարզ է, խնդրում ենք օգտագործել ավելի բարդ գաղտնաբառ",
      (value) => {
        if (!value) return false;
        const lowered = value.toLowerCase();
        return !simplePasswords.includes(lowered);
      }
    ),

  role: yup
    .string()
    .oneOf(["customer", "seller"], "Ընտրեք դեր։")
    .required("Ընտրեք դեր։"),

  phone: yup
    .string()
    .required("Լրացրեք հեռախոսահամարը")
    .matches(/^(\+374|0)?\d{8}$/, "Մուտքագրեք ճիշտ հեռախոսահամար"),
});
