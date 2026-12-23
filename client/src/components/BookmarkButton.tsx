import { useAppStore } from '../stores/appStore';
import type { BookmarkKind } from '../lib/storage';

export function BookmarkButton({
  kind,
  id,
  title,
  path,
}: {
  kind: BookmarkKind;
  id: string;
  title: string;
  path: string;
}) {
  const bookmarks = useAppStore((s) => s.data.bookmarks);
  const toggle = useAppStore((s) => s.toggleBookmark);
  const saved = bookmarks.some((b) => b.kind === kind && b.id === id);
  return (
    <button
      type="button"
      className={`btn btn-sm ${saved ? 'btn-primary' : 'btn-outline'}`}
      aria-pressed={saved}
      onClick={() => toggle({ kind, id, title, path })}
    >
      {saved ? '★ Bookmarked' : '☆ Bookmark'}
    </button>
  );
}
