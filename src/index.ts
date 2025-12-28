import express, { Request, Response } from "express";
import cors from "cors";
import { db } from "./db";
import { properties } from "./db/schema";
import { eq } from "drizzle-orm";

const app = express();
const port = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Property App Backend Running");
});

app.post("/properties", async (req: Request, res: Response) => {
  try {
    const { title, description, address, price, type } = req.body;
    const newProperty = await db
      .insert(properties)
      .values({
        title,
        description,
        address,
        price: Number(price),
        type,
      })
      .returning();
    res.json(newProperty[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to create property" });
  }
});

app.get("/properties", async (req: Request, res: Response) => {
  try {
    const allProperties = await db.select().from(properties);
    res.json(allProperties);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

app.get("/properties/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const property = await db.query.properties.findFirst({
      where: eq(properties.id, Number(id)),
    });
    if (!property) return res.status(404).json({ error: "Property not found" });
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch property" });
  }
});

app.put("/properties/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, address, price, type } = req.body;
    const updatedProperty = await db
      .update(properties)
      .set({
        title,
        description,
        address,
        price: Number(price),
        type,
      })
      .where(eq(properties.id, Number(id)))
      .returning();
    res.json(updatedProperty[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update property" });
  }
});

app.delete("/properties/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await db.delete(properties).where(eq(properties.id, Number(id)));
    res.json({ message: "Property deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete property" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
