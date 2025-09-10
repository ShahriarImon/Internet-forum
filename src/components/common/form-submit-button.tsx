"use client";
import { Button } from "@nextui-org/react";
import React, { ReactNode } from "react";
import { useFormStatus } from "react-dom";

const FormSubmitButton = ({ children }: { children: ReactNode }) => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" isLoading={pending}>
      {children}
    </Button>
  );
};

export default FormSubmitButton;
