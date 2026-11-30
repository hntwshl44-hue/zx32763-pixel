
import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// عرض جميع الوكالات
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("agencies")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ error: "تعذر جلب الوكالات" });
  }

  res.json(data);
});

// إنشاء وكالة جديدة
router.post("/", async (req, res) => {
  const name = String(req.body.name || "").trim();

  if (!name || name.length > 100) {
    return res.status(400).json({ error: "اسم الوكالة مطلوب" });
  }

  const { data, error } = await supabase
    .from("agencies")
    .insert({ name })
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: "تعذر إنشاء الوكالة" });
  }

  res.status(201).json(data);
});

export default router;
