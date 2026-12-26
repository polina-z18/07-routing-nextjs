"use client";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/client";
import Modal from "@/components/Modal/Modal";
import css from "./NotePreview.module.css";
export default function NotePreview({ id }: { id: string }) {
  const router = useRouter();
  const close = () => router.back();
  const { data: note, isPending } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
    staleTime: 30000,
    retry: 1,
  });
  return (
    <Modal onClose={close}>
      <div className={css.item}>
        <button type="button" autoFocus className={css.backBtn} onClick={close}>
          Back to notes
        </button>
        {isPending ? (
          <p>Loading, please wait...</p>
        ) : note ? (
          <>
            <div className={css.header}>
              <h2>{note.title}</h2>
            </div>
            <p className={css.tag}>{note.tag}</p>
            <p className={css.content}>{note.content}</p>
            <time className={css.date} dateTime={note.createdAt}>
              {new Date(note.createdAt).toLocaleDateString("en-US")}
            </time>
          </>
        ) : (
          <p>Could not load note.</p>
        )}
      </div>
    </Modal>
  );
}
