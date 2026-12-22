"use client";
import { useState } from "react";

export default function useConnectForm() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [formState, setFormState] = useState<{
    name: string;
    phone: string;
    email: string;
    message: string;
  }>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  //onchange function for state update
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setHasSubmitted(false);
  };

  const onSuccess = () => {
    setFormState({
      name: "",
      phone: "",
      email: "",
      message: "",
    });
    setHasSubmitted(true);
  };

  return { formState, onSuccess, onChange, hasSubmitted };
}
