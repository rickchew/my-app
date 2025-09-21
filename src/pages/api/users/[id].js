import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { id } = req.query; // get id from URL

  if (req.method === "DELETE") {
    try {
      await prisma.user.delete({ where: { id: Number(id) } });
      res.status(200).json({ message: "Deleted" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  } else {
    res.setHeader("Allow", ["DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
