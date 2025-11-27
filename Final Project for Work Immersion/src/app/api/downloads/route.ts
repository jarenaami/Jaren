export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { createEntity, deleteEntity, listEntities, updateEntity } from "@/lib/content-service";
import { DownloadFile } from "@/types/content";

const key = "downloads";

export async function GET() {
  try {
    const data = await listEntities<DownloadFile>(key);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Omit<DownloadFile, "id">;
    const created = await createEntity<DownloadFile>(key, body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...rest } = (await request.json()) as DownloadFile;
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const updated = await updateEntity<DownloadFile>(key, id, rest);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = (await request.json()) as { id?: string };
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    await deleteEntity<DownloadFile>(key, id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

