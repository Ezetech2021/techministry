import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="container center">
        <h1>Page not found</h1>
        <p className="lead">The page you're looking for isn't here.</p>
        <Link href="/" className="btn btn-primary">Go home</Link>
      </div>
    </main>
  );
}
