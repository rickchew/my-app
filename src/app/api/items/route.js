// src/app/api/items/route.js
let items = []; // in-memory (resets after redeploy)

export async function GET() {
  return Response.json(items);
}

export async function POST(req) {
  const body = await req.json();
  const newItem = { id: Date.now(), text: body.text };
  items.push(newItem);
  return Response.json(newItem, { status: 201 });
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = parseInt(searchParams.get("id"));
  items = items.filter(item => item.id !== id);
  return Response.json({ message: "Deleted" });
}
