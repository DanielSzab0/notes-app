import NoteDetails from "@/components/NoteDetails";
import Link from "next/link";

export default async function NotePage({
  params,
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link
            href="/notes"
            className="text-blue-500 hover:text-blue-600 mb-4 inline-block"
          >
            &#129040; Back to All Notes{" "}
          </Link>
        </div>
        <NoteDetails noteId={Number(noteId)} />
      </div>
    </div>
  );
}
