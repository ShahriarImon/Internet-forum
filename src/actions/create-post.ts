"use server";

import { auth } from "@/auth";
import { db } from "@/db";
import { revalidatePath } from "next/cache";
import paths from "@/paths";
import z from "zod";
import { redirect } from "next/navigation";

interface createPostType {
  error: {
    title?: string[];
    content?: string[];
    _form?: string[];
  };
}

const createPostSchema = z.object({
  title: z
    .string()
    .min(3)
    .regex(/^[A-Za-z-_]+$/, {
      message: "must be letter or dashes without digit",
    }),
  content: z.string().min(10),
});

export async function createPost(
  slug: string,
  formState: createPostType,
  formData: FormData
): Promise<createPostType> {
  const session = await auth();
  if (!session?.user) {
    return { error: { _form: ["Must be logged in to create post"] } };
  }
  const result = createPostSchema?.safeParse({
    title: formData?.get("title"),
    content: formData?.get("content"),
  });

  if (!result?.success) {
    return {
      error: result?.error?.flatten()?.fieldErrors,
    };
  }

  const topic = await db.topic.findFirst({
    where: { slug: slug },
  });

  if (!topic?.id) {
    return { error: { _form: ["No topic found!"] } };
  }
  let post;
  try {
    post = await db.post.create({
      data: {
        title: result?.data?.title,
        content: result?.data?.content,
        userId: session?.user?.id,
        topicId: topic?.id,
      },
    });
  } catch (err: unknown) {
    if (err instanceof Error) {
      return {
        error: {
          _form: [err?.message],
        },
      };
    } else {
      return {
        error: {
          _form: ["Failed to create post!"],
        },
      };
    }
  }

  revalidatePath(paths?.topicShow(slug));
  redirect(paths?.postShow(slug, post?.id));
  // TODO: revalidate the topic show page
}
