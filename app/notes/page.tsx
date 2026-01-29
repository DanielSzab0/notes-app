import AllNotes from "@/components/AllNotes";
import Link from "next/link";

export default function NotesPage() {
  return (
    <div>
      <div>
        <div>
          <Link href="/">&#129040; Back to Home </Link>

          <h1>All Notes</h1>

          <AllNotes />
        </div>
      </div>
    </div>
  );
}
