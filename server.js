import agenciesRouter from "./agencies.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({
  origin: process.env.APP_ORIGIN || false
}));
app.use(express.json());
app.use("/api/agencies", agenciesRouter);
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.get("/", (req, res) => {
  res.json({
    name: "شات عراقية",
    status: "running",
    message: "أهلاً بكم في شات عراقية 🇮🇶"
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/rooms", async (req, res) => {
  const { data, error } = await supabase
    .from("rooms")
    .select("id,name,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ error: "تعذر جلب الغرف" });
  }

  res.json(data);
});

app.post("/api/rooms", async (req, res) => {
  const name = String(req.body.name || "").trim();

  if (!name || name.length > 60) {
    return res.status(400).json({
      error: "اسم الغرفة مطلوب وبحد أقصى 60 حرفاً"
    });
  }

  const { data, error } = await supabase
    .from("rooms")
    .insert({ name })
    .select()
    .single();

  if (error) {
    return res.status(500).json({
      error: "تعذر إنشاء الغرفة"
    });
  }

  res.status(201).json(data);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Shat Iraqia server running on ${PORT}`);
});
