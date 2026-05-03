import { Router, type IRouter } from "express";
import { db, visitorsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/track", async (req, res) => {
  try {
    const { event, name, email, message, referrer } = req.body;
    const validEvents = ["page_view", "resume_click", "contact_submit"];
    if (!event || !validEvents.includes(event)) {
      res.status(400).json({ error: "Invalid event" });
      return;
    }

    const cleanedEmail = typeof email === "string" && email.trim() ? email.trim() : null;
    const cleanedName = typeof name === "string" && name.trim() ? name.trim() : null;
    const cleanedMessage = typeof message === "string" && message.trim() ? message.trim() : null;
    const cleanedReferrer = typeof referrer === "string" && referrer.trim() ? referrer.trim() : null;

    if (event === "resume_click" && !cleanedEmail) {
      res.status(400).json({ error: "Email is required for resume clicks" });
      return;
    }

    const ip =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
      req.socket.remoteAddress ||
      "unknown";

    await db.insert(visitorsTable).values({
      event,
      name: cleanedName,
      email: cleanedEmail,
      message: cleanedMessage,
      referrer: cleanedReferrer,
      userAgent: req.headers["user-agent"] || null,
      ip,
    });

    res.json({ ok: true });
  } catch (err) {
    req.log.error(err, "Failed to track event");
    res.status(500).json({ error: "Internal error" });
  }
});

router.get("/visitors", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(visitorsTable)
      .orderBy(desc(visitorsTable.createdAt))
      .limit(500);
    res.json(rows);
  } catch (err) {
    req.log.error(err, "Failed to fetch visitors");
    res.status(500).json({ error: "Internal error" });
  }
});

export default router;
