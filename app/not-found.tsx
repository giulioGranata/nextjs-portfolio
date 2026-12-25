import Link from "next/link";
export default function NotFound() {
  return (
    <>
      <h1 className="intro">Page not found</h1>
      <Link className="ink" href="/">
        Back to selected work
      </Link>
    </>
  );
}
