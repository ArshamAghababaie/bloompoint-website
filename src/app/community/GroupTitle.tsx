/** Bebas Neue has no lowercase, so the "s" in "MEs" is drawn smaller. */
export default function GroupTitle({ title }: { title: string }) {
  const [before, after] = title.split("MEs");
  if (after === undefined) return title;

  return (
    <>
      {before}ME<span className="text-[0.75em]">s</span>
      {after}
    </>
  );
}
