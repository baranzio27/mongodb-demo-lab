import clientPromise from "@/lib/mongodb";

export async function GET() {

  try {

    const client = await clientPromise;

    return Response.json({
      status: "Connected to MongoDB"
    });

  } catch (error) {

    console.error(error);

    return Response.json({
      error: "Connection failed"
    }, { status: 500 });

  }

}