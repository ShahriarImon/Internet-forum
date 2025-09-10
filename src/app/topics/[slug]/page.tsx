import CreatePostForm from "@/components/posts/create-post-form";
import { db } from "@/db";

export default async function TopicShowPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      <div className="col-span-3">
        <h1 className="text-xl m-2">{params?.slug}</h1>
      </div>
      <div className="border shadow py-3 px-2">
        <CreatePostForm slug={params?.slug} />
        {/* <Divider className="my-2" />
        <h3 className="text-lg">Topics</h3>
        <TopicList /> */}
      </div>
    </div>
  );
}
