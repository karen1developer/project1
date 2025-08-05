import * as yup from "yup";

export const schema_of_sign_in = yup.object().shape({
  email: yup
    .string()
    .required("Էլ․ հասցեն պարտադիր է։")
    .email("Էլ․ հասցեն անվավեր է։"),

  password: yup
    .string()
    .required("Գաղտնաբառը պարտադիր է։")
    .min(6, "Գաղտնաբառը պետք է գոնե 6 նիշ լինի։"),
});
