"use server";

import { auth } from "@/auth";
import { db } from "@/db";
import paths from "@/paths";
import { Topic } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";

const createTopicSchema = z.object({
  name: z
    .string()
    .min(5)
    .regex(/^[a-z-]+$/, {
      message: "must be lowercase letter or dashes  without space",
    }),
  description: z.string().min(10),
});

export interface createTopicFormState {
  error: { name?: string[]; description?: string[]; _form?: string[] };
}

export async function createTopic(
  formState: createTopicFormState,
  formData: FormData
): Promise<createTopicFormState> {
  const session = await auth();
  const result = createTopicSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });

  if (!result?.success) {
    return { error: result?.error?.flatten()?.fieldErrors };
  }

  if (!session?.user) {
    return { error: { _form: ["Please login to create topic"] } };
  }

  let topic: Topic;
  try {
    topic = await db.topic.create({
      data: { slug: result.data?.name, description: result.data?.description },
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { error: { _form: [error?.message] } };
    } else {
      return { error: { _form: ["Something went wrong!"] } };
    }
  }
  revalidatePath("/");
  redirect(paths?.topicShow(topic?.slug));

  // TODO: revalidate the homepage
}
