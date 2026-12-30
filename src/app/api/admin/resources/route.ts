import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  getAllResources,
  addResource,
  updateResource,
  deleteResource,
  QuizResource,
  ResourceKind,
  ResourceStatus,
} from "@/lib/admin/resources-store";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 Mo

const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".md",
  ".csv",
  ".json",
  ".xlsx",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".mp3",
  ".wav",
  ".ogg",
  ".mp4",
]);

function inferKindFromFile(ext: string, mime: string): ResourceKind {
  if (mime.startsWith("image/") || [".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
    return "image";
  }
  if (mime.startsWith("audio/") || [".mp3", ".wav", ".ogg"].includes(ext)) {
    return "audio";
  }
  if (mime.startsWith("video/") || ext === ".mp4") {
    return "video";
  }
  return "document";
}

function sanitizeFileName(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._-]/g, "_");
  return base.slice(0, 120) || "document";
}

function mapSupabaseRow(row: Record<string, unknown>): QuizResource {
  return {
    id: String(row.id),
    title: String(row.title || ""),
    description: String(row.description || ""),
    categorySlug: String(row.category_slug || "histoire-royaumes"),
    resourceType: (row.resource_type as ResourceKind) || "document",
    fileUrl: row.file_url ? String(row.file_url) : undefined,
    externalUrl: row.external_url ? String(row.external_url) : undefined,
    fileName: row.file_name ? String(row.file_name) : undefined,
    mimeType: row.mime_type ? String(row.mime_type) : undefined,
    fileSizeBytes: row.file_size_bytes ? Number(row.file_size_bytes) : undefined,
    authorSource: row.author_source ? String(row.author_source) : undefined,
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    status: (row.status as ResourceStatus) || "validated",
    createdAt: String(row.created_at || new Date().toISOString()),
    updatedAt: String(row.updated_at || new Date().toISOString()),
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const query = searchParams.get("q")?.trim().toLowerCase();

    let items: QuizResource[] | null = null;
    let source: "supabase" | "local" = "local";

    if (isServerSupabaseConfigured()) {
      try {
        const supabase = await createServerSupabaseClient();
        const { data, error } = await supabase
          .from("quiz_resources")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && Array.isArray(data)) {
          items = data.map((row) => mapSupabaseRow(row as Record<string, unknown>));
          source = "supabase";
        }
      } catch {
        // Fallback local si les tables ne sont pas encore créées
      }
    }

    if (!items) {
      items = getAllResources();
    }

    if (category && category !== "all") {
      items = items.filter((r) => r.categorySlug === category);
    }
    if (type && type !== "all") {
      items = items.filter((r) => r.resourceType === type);
    }
    if (status && status !== "all") {
      items = items.filter((r) => r.status === status);
    }
    if (query) {
      items = items.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          (r.authorSource || "").toLowerCase().includes(query) ||
          r.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    return NextResponse.json({
      resources: items,
      total: items.length,
      storageSource: source,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors du chargement des ressources." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    const now = new Date().toISOString();

    let title = "";
    let description = "";
    let categorySlug = "histoire-royaumes";
    let authorSource = "";
    let externalUrl = "";
    let tags: string[] = [];
    let resolvedType: ResourceKind = "note";
    let status: ResourceStatus = "validated";
    let fileUrl: string | undefined;
    let fileName: string | undefined;
    let mimeType: string | undefined;
    let fileSizeBytes: number | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();

      title = String(formData.get("title") || "").trim();
      description = String(formData.get("description") || "").trim();
      categorySlug = String(formData.get("categorySlug") || "histoire-royaumes").trim();
      authorSource = String(formData.get("authorSource") || "").trim();
      externalUrl = String(formData.get("externalUrl") || "").trim();
      const rawTags = String(formData.get("tags") || "");
      const requestedType = String(formData.get("resourceType") || "").trim() as ResourceKind | "";
      status = (String(formData.get("status") || "validated").trim() || "validated") as ResourceStatus;
      const file = formData.get("file");

      if (!title) {
        return NextResponse.json(
          { error: "Le titre du document ou de la ressource est obligatoire." },
          { status: 400 }
        );
      }

      tags = rawTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      resolvedType = requestedType || (externalUrl ? "link" : "note");

      if (file && file instanceof File && file.size > 0) {
        if (file.size > MAX_FILE_SIZE) {
          return NextResponse.json(
            { error: "Fichier trop volumineux. La taille maximale autorisée est de 10 Mo." },
            { status: 400 }
          );
        }

        const safeName = sanitizeFileName(file.name);
        const ext = path.extname(safeName).toLowerCase();

        if (!ALLOWED_EXTENSIONS.has(ext)) {
          return NextResponse.json(
            {
              error: `Extension non autorisée (${ext || "inconnue"}). Formats acceptés : PDF, DOCX, TXT, CSV, JSON, JPG, PNG, WEBP, MP3, WAV, MP4.`,
            },
            { status: 400 }
          );
        }

        const uniqueName = `${Date.now()}-${safeName}`;
        const arrayBuffer = await file.arrayBuffer();
        const fileBuffer = Buffer.from(arrayBuffer);

        mimeType = file.type || "application/octet-stream";
        fileName = file.name;
        fileSizeBytes = file.size;
        resolvedType = requestedType || inferKindFromFile(ext, mimeType);

        // 1. Tenter l'upload dans Supabase Storage (bucket quiz-resources)
        let uploadedToSupabase = false;
        if (isServerSupabaseConfigured()) {
          try {
            const supabase = await createServerSupabaseClient();
            const storagePath = `${categorySlug}/${uniqueName}`;
            const { error: uploadError } = await supabase.storage
              .from("quiz-resources")
              .upload(storagePath, fileBuffer, {
                contentType: mimeType,
                upsert: false,
              });

            if (!uploadError) {
              const { data: pub } = supabase.storage
                .from("quiz-resources")
                .getPublicUrl(storagePath);
              if (pub?.publicUrl) {
                fileUrl = pub.publicUrl;
                uploadedToSupabase = true;
              }
            }
          } catch {
            // Fallback stockage local
          }
        }

        // 2. Fallback stockage local public/uploads/resources/
        if (!uploadedToSupabase) {
          const uploadDir = path.join(process.cwd(), "public", "uploads", "resources");
          if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
          }
          fs.writeFileSync(path.join(uploadDir, uniqueName), fileBuffer);
          fileUrl = `/uploads/resources/${uniqueName}`;
        }
      }

      if (!fileUrl && !externalUrl && !description) {
        return NextResponse.json(
          { error: "Veuillez joindre un fichier, indiquer un lien ou saisir le contenu de la fiche." },
          { status: 400 }
        );
      }
    } else {
      const body = await request.json();
      title = String(body.title || "").trim();
      description = String(body.description || "").trim();
      categorySlug = String(body.categorySlug || "histoire-royaumes");
      authorSource = String(body.authorSource || "").trim();
      externalUrl = String(body.externalUrl || "").trim();
      resolvedType = (body.resourceType as ResourceKind) || (externalUrl ? "link" : "note");
      status = (body.status as ResourceStatus) || "validated";
      tags = Array.isArray(body.tags)
        ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
        : typeof body.tags === "string"
        ? body.tags
            .split(",")
            .map((t: string) => t.trim())
            .filter(Boolean)
        : [];

      if (!title) {
        return NextResponse.json(
          { error: "Le titre de la ressource est obligatoire." },
          { status: 400 }
        );
      }
    }

    const finalSource = authorSource || "Équipe Éditoriale Explore Parakou";

    // Enregistrer dans Supabase si la table quiz_resources est disponible et autorisée
    if (isServerSupabaseConfigured()) {
      try {
        const supabase = await createServerSupabaseClient();
        const { data: inserted, error: insertError } = await supabase
          .from("quiz_resources")
          .insert({
            title,
            description,
            category_slug: categorySlug,
            resource_type: resolvedType,
            file_url: fileUrl || null,
            external_url: externalUrl || null,
            file_name: fileName || null,
            mime_type: mimeType || null,
            file_size_bytes: fileSizeBytes || null,
            author_source: finalSource,
            tags,
            status,
          })
          .select("*")
          .single();

        if (!insertError && inserted) {
          const mapped = mapSupabaseRow(inserted as Record<string, unknown>);
          return NextResponse.json({ success: true, resource: mapped, storageSource: "supabase" }, { status: 201 });
        }
      } catch {
        // Fallback local si migration non encore appliquée ou session non-admin
      }
    }

    const resource: QuizResource = {
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      description,
      categorySlug,
      resourceType: resolvedType,
      fileUrl,
      externalUrl: externalUrl || undefined,
      fileName,
      mimeType,
      fileSizeBytes,
      authorSource: finalSource,
      tags,
      status,
      createdAt: now,
      updatedAt: now,
    };

    addResource(resource);
    return NextResponse.json({ success: true, resource, storageSource: "local" }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors de l'ajout de la ressource." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: "Identifiant id requis." }, { status: 400 });
    }

    if (isServerSupabaseConfigured()) {
      try {
        const supabase = await createServerSupabaseClient();
        const dbUpdates: Record<string, unknown> = { updated_at: new Date().toISOString() };
        if (updates.status) dbUpdates.status = updates.status;
        if (updates.title) dbUpdates.title = updates.title;
        if (updates.description !== undefined) dbUpdates.description = updates.description;
        if (updates.categorySlug) dbUpdates.category_slug = updates.categorySlug;

        const { data, error } = await supabase
          .from("quiz_resources")
          .update(dbUpdates)
          .eq("id", id)
          .select("*")
          .single();

        if (!error && data) {
          return NextResponse.json({
            success: true,
            resource: mapSupabaseRow(data as Record<string, unknown>),
            storageSource: "supabase",
          });
        }
      } catch {
        // Fallback local
      }
    }

    const updated = updateResource(id, updates);
    if (!updated) {
      return NextResponse.json({ error: "Ressource introuvable." }, { status: 404 });
    }

    return NextResponse.json({ success: true, resource: updated, storageSource: "local" });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de la ressource." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Identifiant id requis." }, { status: 400 });
    }

    if (isServerSupabaseConfigured()) {
      try {
        const supabase = await createServerSupabaseClient();
        const { error } = await supabase.from("quiz_resources").delete().eq("id", id);
        if (!error) {
          return NextResponse.json({ success: true, deletedId: id, storageSource: "supabase" });
        }
      } catch {
        // Fallback local
      }
    }

    const removed = deleteResource(id);
    if (!removed) {
      return NextResponse.json({ error: "Ressource introuvable." }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: id, storageSource: "local" });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la suppression de la ressource." },
      { status: 500 }
    );
  }
}
