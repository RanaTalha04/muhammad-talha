/**
 * Visible placeholder for content only Talha can provide. Shows as a dashed
 * note in `npm run dev`; renders nothing in production builds, so the live
 * site never shows "TODO". Search the code for "TODO(placeholder)" to find them all.
 */
const Todo = ({ children }: { children: React.ReactNode }) =>
  import.meta.env.DEV ? (
    <p className="my-3 rounded-md border border-dashed border-destructive/60 px-3 py-2 font-mono text-xs text-destructive">
      TODO(placeholder): {children}
    </p>
  ) : null;

export default Todo;
