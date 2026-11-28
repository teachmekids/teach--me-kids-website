import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const allowedPrograms = new Set(["KG1", "KG2", "KG3"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parent_name = String(body.parent_name || "").trim().slice(0, 120);
    const phone = String(body.phone || "").trim().slice(0, 30);
    const email = String(body.email || "").trim().slice(0, 180);
    const child_name = String(body.child_name || "").trim().slice(0, 120);
    const birth_date = body.birth_date ? String(body.birth_date).slice(0, 10) : null;
    const program = String(body.program || "");
    const notes = String(body.notes || "").trim().slice(0, 1000);

    if (!parent_name || !phone || !child_name || !allowedPrograms.has(program)) {
      return NextResponse.json({ error: "يرجى تعبئة الحقول المطلوبة واختيار مرحلة صحيحة." }, { status: 400 });
    }
    if (birth_date && !/^\d{4}-\d{2}-\d{2}$/.test(birth_date)) {
      return NextResponse.json({ error: "صيغة تاريخ الميلاد غير صحيحة." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({ error: "لم يتم ربط قاعدة البيانات بعد. يرجى التواصل عبر واتساب." }, { status: 503 });
    }

    const { error } = await supabase.from("admission_requests").insert({
      parent_name, phone, email: email || null, child_name,
      birth_date, requested_program: program, notes: notes || null,
      status: "new"
    });
    if (error) {
      console.error("Admission insert failed:", error.message);
      return NextResponse.json({ error: "تعذر حفظ الطلب حاليًا. يرجى المحاولة لاحقًا." }, { status: 500 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذر معالجة الطلب." }, { status: 400 });
  }
}
