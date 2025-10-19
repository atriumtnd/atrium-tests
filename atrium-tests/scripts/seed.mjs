// scripts/seed.mjs
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!SUPABASE_URL || !SUPABASE_ANON) {
  console.error("❌ Env faltando: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY");
  process.exit(1);
}
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// Ajuste o arquivo aqui, se necessário:
const file = path.join(process.cwd(), "seed", "inteligencia_emocional.json");

async function run() {
  if (!fs.existsSync(file)) {
    console.error(`❌ Arquivo não encontrado: ${file}`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const { slug, title, description, dimensions, items } = data;

  if (!slug || !Array.isArray(items) || items.length === 0) {
    console.error("❌ JSON inválido: precisa de slug e pelo menos 1 item.");
    process.exit(1);
  }

  // 1) Verifica se o teste já existe
  const { data: existing, error: eFind } = await supabase
    .from("tests")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();
  if (eFind) throw eFind;

  let testId;

  if (existing?.id) {
    // 2A) Atualiza metadados do teste existente
    const { error: eUpd } = await supabase
      .from("tests")
      .update({
        title,
        description,
        scoring_config: { dimensions },
      })
      .eq("id", existing.id);
    if (eUpd) throw eUpd;

    testId = existing.id;

    // 2B) Remove itens anteriores para evitar duplicidade/ordem velha
    const { error: eDel } = await supabase
      .from("test_items")
      .delete()
      .eq("test_id", testId);
    if (eDel) throw eDel;

    console.log(`ℹ️ Teste existente atualizado e itens antigos removidos: ${slug}`);
  } else {
    // 2C) Insere novo teste
    const { data: created, error: eIns } = await supabase
      .from("tests")
      .insert({
        slug,
        title,
        description,
        scoring_config: { dimensions },
      })
      .select("id")
      .single();
    if (eIns) throw eIns;
    testId = created.id;
    console.log(`🆕 Teste criado: ${slug}`);
  }

  // 3) Prepara itens novos
  const itemsPayload = items.map((it) => ({
    test_id: testId,
    order_idx: it.order,
    item_text: it.text,
    options: it.options ?? [1, 2, 3, 4, 5],
    attribute: it.attribute,
  }));

  // 4) Insere itens novos
  const { error: eItems } = await supabase.from("test_items").insert(itemsPayload);
  if (eItems) throw eItems;

  console.log(`✅ Seed concluído com sucesso: ${slug} (itens: ${itemsPayload.length})`);
}

run().catch((err) => {
  console.error("❌ Falha no seed:", err?.message || err);
  process.exit(1);
});
