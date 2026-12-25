import { notFound } from "next/navigation";
import { isAxiosError } from "axios";
import css from "./NoteDetails.module.css";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/server";
import NoteDetailsClient from "./NoteDetails.client";

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  const error = queryClient.getQueryState(["note", id])?.error;
  if (isAxiosError(error) && [400, 404].includes(error.response?.status ?? 0))
    notFound();
  if (error) throw new Error("Unable to load note");
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className={css.main}>
        <NoteDetailsClient />
      </main>
    </HydrationBoundary>
  );
}
