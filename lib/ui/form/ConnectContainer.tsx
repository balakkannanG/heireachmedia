"use client";
import useConnectForm from "@/lib/hooks/useConnectForm";
import FormContent from "./connect";

export default function ConnectContainer() {
  const { formState, onSuccess, onChange } = useConnectForm();
  return (
    <section className="mt-10">
      <FormContent
        formState={formState}
        onSuccess={onSuccess}
        onChange={onChange}
      />
    </section>
  );
}
