"use client";

import { useNotes } from "@/context/NotesConttext";
import Link from "next/link";

export default function AllNotes() {
  const { notes, deleteNote } = useNotes();

  if (notes.length === 0) {
    return (
      <p className="text-gray-500 italic">
        No notes yet. Add your first note on the Home page!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {notes.map((note, key) => (
        <div key={key} className="p-4 border border-gray-200 rounded-lg">
          <h3 className="font-semibold mb-2">Note #{note.id}</h3>
          <p className="text-gray-600 mb-2">{note.text}</p>
          <p className="text-xs text-gray-500 mb-2">
            Created: {note.createdAt}
          </p>

          <Link
            href={`/notes/${note.id}`}
            className="text-blue-500 hover:text-blue-600 text-sm"
          >
            View detals &#129178;
          </Link>
        </div>
      ))}
    </div>
  );
}
