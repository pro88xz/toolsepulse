import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <p className="kicker">404</p>
      <h1 className="display mt-3 text-5xl">This page is not here.</h1>
      <p className="mt-4 max-w-lg text-lg text-ink-2">
        ToolsePulse is now a pay and tax site for Nigeria, Ghana, Kenya, Sierra Leone, Liberia and The Gambia. The old file tools have been retired.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href="/nigeria/paye-calculator">
          Nigeria salary calculator
        </Link>
        <Link className="btn btn-primary" href="/ghana/paye-calculator">
          Ghana salary calculator
        </Link>
        <Link className="btn" href="/">
          Home
        </Link>
      </div>
    </div>
  );
}
