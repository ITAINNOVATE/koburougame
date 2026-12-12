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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const query = searchParams.get("q")?.trim().toLowerCase();

    let items = getAllResources();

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

    // 1. Cas Multipart FormData (upload réel de fichier : PDF, DOCX, CSV, image, audio...)
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();

      const title = String(formData.get("title") || "").trim();
      const description = String(formData.get("description") || "").trim();
      const categorySlug = String(formData.get("categorySlug") || "histoire-royaumes").trim();
      const authorSource = String(formData.get("authorSource") || "").trim();
      const externalUrl = String(formData.get("externalUrl") || "").trim();
      const rawTags = String(formData.get("tags") || "");
      const requestedType = String(formData.get("resourceType") || "").trim() as ResourceKind | "";
      const status = (String(formData.get("status") || "validated").trim() || "validated") as ResourceStatus;
      const file = formData.get("file");

      if (!title) {
        return NextResponse.json(
          { error: "Le titre du document ou de la ressource est obligatoire." },
          { status: 400 }
        );
      }

      const tags = rawTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      let fileUrl: string | undefined;
      let fileName: string | undefined;
      let mimeType: string | undefined;
      let fileSizeBytes: number | undefined;
      let resolvedType: ResourceKind = requestedType || (externalUrl ? "link" : "note");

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
        const uploadDir = path.join(process.cwd(), "public", "uploads", "resources");

        try {
          if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
          }
          const arrayBuffer = await file.arrayBuffer();
          fs.writeFileSync(path.join(uploadDir, uniqueName), Buffer.from(arrayBuffer));
        } catch {
          return NextResponse.json(
            { error: "Impossible d'écrire le fichier sur le stockage serveur." },
            { status: 500 }
          );
        }

        fileUrl = `/uploads/resources/${uniqueName}`;
        fileName = file.name;
        mimeType = file.type || "application/octet-stream";
        fileSizeBytes = file.size;
        resolvedType = requestedType || inferKindFromFile(ext, mimeType);
      }

      if (!fileUrl && !externalUrl && !description) {
        return NextResponse.json(
          { error: "Veuillez joindre un fichier, indiquer un lien ou saisir le contenu de la fiche." },
          { status: 400 }
        );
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
        authorSource: authorSource || "Équipe Éditoriale Explore Parakou",
        tags,
        status,
        createdAt: now,
        updatedAt: now,
      };

      addResource(resource);
      return NextResponse.json({ success: true, resource }, { status: 201 });
    }

    // 2. Cas JSON (liens externes / fiches de notes éditoriales)
    const body = await request.json();
    const {
      title,
      description,
      categorySlug,
      resourceType,
      externalUrl,
      authorSource,
      tags,
      status,
    } = body;

    if (!title || !String(title).trim()) {
      return NextResponse.json(
        { error: "Le titre de la ressource est obligatoire." },
        { status: 400 }
      );
    }

    const resource: QuizResource = {
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: String(title).trim(),
      description: String(description || "").trim(),
      categorySlug: String(categorySlug || "histoire-royaumes"),
      resourceType: (resourceType as ResourceKind) || (externalUrl ? "link" : "note"),
      externalUrl: externalUrl ? String(externalUrl).trim() : undefined,
      authorSource: authorSource ? String(authorSource).trim() : "Équipe Éditoriale Explore Parakou",
      tags: Array.isArray(tags)
        ? tags.map((t: unknown) => String(t).trim()).filter(Boolean)
        : typeof tags === "string"
        ? tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      status: (status as ResourceStatus) || "validated",
      createdAt: now,
      updatedAt: now,
    };

    addResource(resource);
    return NextResponse.json({ success: true, resource }, { status: 201 });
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

    const updated = updateResource(id, updates);
    if (!updated) {
      return NextResponse.json({ error: "Ressource introuvable." }, { status: 404 });
    }

    return NextResponse.json({ success: true, resource: updated });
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

    const removed = deleteResource(id);
    if (!removed) {
      return NextResponse.json({ error: "Ressource introuvable." }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: id });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la suppression de la ressource." },
      { status: 500 }
    );
  }
}
