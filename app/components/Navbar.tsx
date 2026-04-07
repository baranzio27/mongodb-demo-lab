import Link from "next/link";

export default function Navbar() {

  return (

    <div className="bg-white border-b px-8 py-4 flex justify-between items-center">

      <div className="font-semibold text-lg">
        MongoDB Demo Lab
      </div>

      <div className="flex gap-6 text-sm">

        <Link href="/">
          Home
        </Link>

        <Link href="/customer360">
          Customer 360
        </Link>

        <Link href="/schema">
          Schema
        </Link>

        <Link href="/architecture">
          Architecture
        </Link>

      </div>

    </div>

  );
}