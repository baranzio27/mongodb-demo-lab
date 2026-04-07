import clientPromise from "@/lib/mongodb";

export async function GET() {

  try {

    const client = await clientPromise;
    const db = client.db("demo");

    const customers = await db
      .collection("customers")
      .find({})
      .toArray();

    return Response.json(customers);

  } catch (error) {

    console.error("MongoDB Error:", error);

    return Response.json(
      { error: "Database connection failed" },
      { status: 500 }
    );

  }
}


export async function POST(request: Request) {

  try {

    const client = await clientPromise;
    const db = client.db("demo");

    const body = await request.json();

    const result = await db
      .collection("customers")
      .insertOne(body);

    return Response.json(result);

  } catch (error) {

    console.error("MongoDB Error:", error);

    return Response.json(
      { error: "Insert failed" },
      { status: 500 }
    );

  }
}