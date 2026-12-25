import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/server";
import { isNoteTag } from "@/types/note";
import { notFound } from "next/navigation";
import NotesClient from "./Notes.client";

export const dynamic = "force-dynamic";

export default async function Notes({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const [filter] = slug;
  if (slug.length !== 1 || (filter !== "all" && !isNoteTag(filter))) notFound();
  const tag = filter === "all" ? undefined : filter;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", tag, "", 1],
    queryFn: () => fetchNotes("", 1, 12, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={filter} tag={tag} />
    </HydrationBoundary>
  );
}
