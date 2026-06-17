"use server";

import { getSupabaseAdmin } from "@/lib/supabase-server";
import { roles } from "@/lib/content";

export type ApplicationState = {
  ok: boolean;
  message: string;
};

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_RESUME_TYPES = new Set<string>([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function str(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function nullable(s: string): string | null {
  return s.length > 0 ? s : null;
}

export async function submitApplication(
  _prev: ApplicationState,
  formData: FormData
): Promise<ApplicationState> {
  const roleSlug = str(formData, "role_slug");
  const role = roles.find((r) => r.slug === roleSlug);
  if (!role) {
    return { ok: false, message: "Unknown role." };
  }

  const fullName = str(formData, "full_name");
  const email = str(formData, "email");
  const phone = str(formData, "phone");
  const linkedin = str(formData, "linkedin_url");
  const portfolio = str(formData, "portfolio_url");
  const coverLetter = str(formData, "cover_letter");

  if (!fullName) return { ok: false, message: "Please enter your full name." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  let resumePath: string | null = null;
  const resume = formData.get("resume");
  if (resume instanceof File && resume.size > 0) {
    if (resume.size > MAX_RESUME_BYTES) {
      return { ok: false, message: "Resume must be under 5 MB." };
    }
    if (!ALLOWED_RESUME_TYPES.has(resume.type)) {
      return { ok: false, message: "Resume must be a PDF or Word document." };
    }
    const safeName = resume.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${roleSlug}/${Date.now()}-${safeName}`;
    try {
      const supabase = getSupabaseAdmin();
      const buf = new Uint8Array(await resume.arrayBuffer());
      const { error } = await supabase.storage
        .from("resumes")
        .upload(path, buf, { contentType: resume.type, upsert: false });
      if (error) {
        return { ok: false, message: `Resume upload failed: ${error.message}` };
      }
      resumePath = path;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      return { ok: false, message: `Server error: ${msg}` };
    }
  }

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("job_applications").insert({
      role_slug: roleSlug,
      role_title: role.title,
      full_name: fullName,
      email,
      phone: nullable(phone),
      linkedin_url: nullable(linkedin),
      portfolio_url: nullable(portfolio),
      cover_letter: nullable(coverLetter),
      resume_path: resumePath,
    });
    if (error) {
      return { ok: false, message: `Submission failed: ${error.message}` };
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, message: `Server error: ${msg}` };
  }

  return {
    ok: true,
    message: "Thanks — your application has been received. We'll be in touch.",
  };
}
