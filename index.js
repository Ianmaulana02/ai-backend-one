import express from "express";
import { createClient } from "@supabase/supabase-js";

const app = express();
app.use(express.json());

const supabase = createClient(
  process.env.https://ynocyuehqposnumaobfs.supabase.co,
  process.env.sb_publishable_E1QsBCM7kdMhz-xvlWh9Hw_Bla7bOYo
);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("API hidup");
});

// MAIN AI COMMAND
app.post("/ai-command", async (req, res) => {
  const cmd = req.body;

  try {
    let result;

    if (cmd.action === "insert") {
      result = await supabase.from(cmd.table).insert(cmd.data);

    } else if (cmd.action === "update") {
      result = await supabase
        .from(cmd.table)
        .update(cmd.data)
        .match(cmd.where);

    } else if (cmd.action === "delete") {
      result = await supabase
        .from(cmd.table)
        .delete()
        .match(cmd.where);

    } else if (cmd.action === "select") {
      result = await supabase
        .from(cmd.table)
        .select("*")
        .match(cmd.where || {});
    }

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PORT FIX (WAJIB)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server jalan di port", PORT);
});
