export default function SchemaPage() {

  return (
    <main className="p-10 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-2">
        Schema Comparison
      </h1>

      <p className="text-gray-600 mb-8">
        Traditional Relational vs MongoDB Document Model
      </p>


      <div className="grid grid-cols-2 gap-8">


        {/* Relational Model */}

        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-xl font-semibold mb-6">
            Traditional Relational Model
          </h2>

          <div className="space-y-4">

            <div className="border p-3 rounded text-center">
              Customers
            </div>

            <div className="text-center text-gray-400">
              ↓ JOIN
            </div>

            <div className="border p-3 rounded text-center">
              Orders
            </div>

            <div className="text-center text-gray-400">
              ↓ JOIN
            </div>

            <div className="border p-3 rounded text-center">
              Support Tickets
            </div>

            <div className="text-center text-gray-400">
              ↓ JOIN
            </div>

            <div className="border p-3 rounded text-center">
              Activity Logs
            </div>

          </div>

          <div className="mt-6 p-4 bg-red-50 rounded">

            <h3 className="font-semibold mb-2">
              Challenges
            </h3>

            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Multiple joins required</li>
              <li>• Slower query performance</li>
              <li>• Complex schema changes</li>
              <li>• Hard to scale</li>
            </ul>

          </div>

        </div>


        {/* MongoDB Model */}

        <div className="bg-white p-6 rounded-lg shadow">

          <h2 className="text-xl font-semibold mb-6">
            MongoDB Document Model
          </h2>

          <div className="border p-4 rounded bg-gray-50">

            <pre className="text-sm">
{`Customer {
  name
  email
  company

  orders: [
    {...}
  ]

  supportTickets: [
    {...}
  ]

  activity: [
    {...}
  ]
}`}
            </pre>

          </div>

          <div className="mt-6 p-4 bg-green-50 rounded">

            <h3 className="font-semibold mb-2">
              Benefits
            </h3>

            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Single query retrieval</li>
              <li>• Real-time Customer 360</li>
              <li>• Flexible schema</li>
              <li>• Easy horizontal scaling</li>
            </ul>

          </div>

        </div>


      </div>


      {/* Performance Comparison */}

      <div className="mt-10 bg-white p-6 rounded-lg shadow">

        <h2 className="text-xl font-semibold mb-4">
          Query Complexity Comparison
        </h2>

        <div className="grid grid-cols-2 gap-8">

          <div>

            <h3 className="font-semibold mb-2">
              SQL Query
            </h3>

            <pre className="text-xs bg-gray-50 p-3 rounded">
{`SELECT *
FROM customers
JOIN orders
JOIN support_tickets
JOIN activity_logs
WHERE customer_id = 1`}
            </pre>

          </div>


          <div>

            <h3 className="font-semibold mb-2">
              MongoDB Query
            </h3>

            <pre className="text-xs bg-gray-50 p-3 rounded">
{`db.customers.find({
  _id: "customer_id"
})`}
            </pre>

          </div>


        </div>

      </div>

    </main>
  );
}