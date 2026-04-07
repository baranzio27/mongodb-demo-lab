import Link from "next/link";

export default function Home() {

  return (

    <main className="p-10">

      <h1 className="text-4xl font-bold mb-2">
        MongoDB Demo Lab
      </h1>

      <div className="bg-blue-50 border border-blue-200 p-4 rounded mb-8">
  <p className="text-sm text-gray-700">
    This demo lab simulates enterprise MongoDB pre-sales scenarios including 
    Customer 360, schema modernization, and architecture recommendation.
  </p>
</div>

      <p className="text-gray-600 mb-10">
        Enterprise MongoDB Pre-Sales Demonstrations
      </p>


      <div className="grid grid-cols-3 gap-6">


        <Link href="/customer360">

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md cursor-pointer">

            <h2 className="text-xl font-semibold mb-2">
              Customer 360
            </h2>

            <p className="text-gray-600 text-sm">
              Unified customer profile using MongoDB document model
            </p>

          </div>

        </Link>


        <Link href="/schema">

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md cursor-pointer">

            <h2 className="text-xl font-semibold mb-2">
              Schema Comparison
            </h2>

            <p className="text-gray-600 text-sm">
              Relational vs MongoDB document model
            </p>

          </div>

        </Link>


        <Link href="/architecture">

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md cursor-pointer">

            <h2 className="text-xl font-semibold mb-2">
              Architecture Generator
            </h2>

            <p className="text-gray-600 text-sm">
              Generate enterprise MongoDB architecture
            </p>

          </div>

        </Link>


      </div>
      <div className="mt-12">

<h2 className="text-2xl font-semibold mb-4">
Business Value Demonstrated
</h2>

<ul className="space-y-2 text-gray-600">
<li>• Customer 360 using MongoDB document model</li>
<li>• Schema modernization from relational databases</li>
<li>• Scalable architecture recommendations</li>
<li>• Real-time customer insights</li>
</ul>

</div>

    </main>

  );
}