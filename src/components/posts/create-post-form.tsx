"use client";
import React from "react";
import {
  Input,
  Button,
  Textarea,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@nextui-org/react";
import { useFormState } from "react-dom";
import { createPost } from "@/actions";
import FormSubmitButton from "../common/form-submit-button";

const CreatePostForm = ({ slug }: { slug: string }) => {
  const [formState, action] = useFormState(createPost.bind(null, slug), {
    error: {},
  });
  return (
    <Popover placement="left">
      <PopoverTrigger>
        <Button color="primary">Create a Post</Button>
      </PopoverTrigger>
      <PopoverContent>
        <form action={action}>
          <div className="flex flex-col gap-4 p-4 w-80">
            <h3 className="text-lg">Create a Topic</h3>
            <Input
              label="Title"
              name="title"
              labelPlacement="outside"
              placeholder="title"
              isInvalid={!!formState?.error?.title}
              errorMessage={formState?.error?.title?.join(", ")}
            />
            <Textarea
              label="content"
              labelPlacement="outside"
              name="content"
              placeholder="Describe your topic"
              isInvalid={!!formState?.error?.content}
              errorMessage={formState?.error?.content?.join(", ")}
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
};

export default CreatePostForm;
