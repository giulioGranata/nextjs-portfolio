import Link from "next/link";
export default function NotFound() {
  return (
    <>
      <h1 className="mb-6">Page not found</h1>
      <Link className="text-primary underline" href="/">
        Back to work
      </Link>
    </>
  );
}
