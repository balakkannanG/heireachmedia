"use client";
import { ToastContainer } from "react-toastify";
import CustomSection from "../customSection";
import ConnectForm from "./ConnectForm";

const classNames = {
  paragraph: "font-amazingSlab text-base text-center ",
};

interface LayoutProps
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  children: React.ReactNode;
}
const Layout = ({ children, ...rest }: LayoutProps) => {
  return (
    <section
      className="flex flex-col mt-2 p-8 md:p-16 max-w-screen-lg mx-auto"
      {...rest}
    >
      {children}
      <ToastContainer />
    </section>
  );
};

interface FormProps {
  formState: {
    name: string;
    phone: string;
    email: string;
    message: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSuccess: () => void;
}
const FormContent = ({ formState, onChange, onSuccess }: FormProps) => {
  return (
    <CustomSection sectionId="let-connect">
      <Layout>
        {/** Let's connect text */}
        <section className="w-full pt-36 lg:pt-2 ">
          <>
            <h2 className="text-primary_text font-bold font-amazingSlab lg:text-[46px] text-3xl text-center">
              Hei, Reach out us!
            </h2>
            <p className={`${classNames.paragraph} mt-3 lg:text-[20px]`}>
              Ready to elevate your Brand to new heights{" "}
            </p>
            <p className={`${classNames.paragraph} mt-3 lg:text-[20px]`}>Let&apos;s make it happen.</p>
          </>

          {/** connect form */}
          <ConnectForm
            onSuccess={onSuccess}
            formState={formState}
            onChange={onChange}
          />
        </section>
      </Layout>
    </CustomSection>
  );
};

export default FormContent;
