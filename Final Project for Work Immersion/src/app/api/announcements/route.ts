export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { createEntity, deleteEntity, listEntities, updateEntity } from "@/lib/content-service";
import { Announcement } from "@/types/content";

const key = "announcements";

export async function GET() {
  try {
    const data = await listEntities<Announcement>(key);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Omit<Announcement, "id">;
    const created = await createEntity<Announcement>(key, body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...rest } = (await request.json()) as Announcement;
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const updated = await updateEntity<Announcement>(key, id, rest);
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
    await deleteEntity<Announcement>(key, id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}

