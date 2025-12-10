import clientPromise from "../../../lib/mongodb";


export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("walls");
    const collections = await db.listCollections().toArray();
    return new Response(JSON.stringify({ collections }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}