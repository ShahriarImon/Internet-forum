"use client";

import {
  Input,
  Button,
  Textarea,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@nextui-org/react";

import * as actions from "@/actions";
import { useFormState } from "react-dom";
import FormSubmitButton from "../common/form-submit-button";

export default function TopicCreateForm() {
  const [formState, action] = useFormState(actions.createTopic, {
    error: {},
  });

  return (
    <Popover placement="left">
      <PopoverTrigger>
        <Button color="primary">Create a Topic</Button>
      </PopoverTrigger>
      <PopoverContent>
        <form action={action}>
          <div className="flex flex-col gap-4 p-4 w-80">
            <h3 className="text-lg">Create a Topic</h3>
            <Input
              label="Name"
              name="name"
              labelPlacement="outside"
              placeholder="Name"
              isInvalid={!!formState?.error?.name}
              errorMessage={formState?.error?.name?.join(", ")}
            />
            <Textarea
              label="Description"
              labelPlacement="outside"
              name="description"
              placeholder="Describe your topic"
              isInvalid={!!formState?.error?.description}
              errorMessage={formState?.error?.description?.join(", ")}
            />
            {formState?.error?._form && (
              <p className="text-red-600">{formState?.error?._form}</p>
            )}
            <FormSubmitButton>Save</FormSubmitButton>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}
