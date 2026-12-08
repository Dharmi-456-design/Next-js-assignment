import { NextResponse } from "next/server";
import connectToDatabase, { isValidObjectId } from "@/lib/db";
import { Milestone, Activity } from "@/models";

// PUT /api/milestones/[id] — updates milestone status and marks completion.
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid milestone ID" }, { status: 400 });
    }

    await connectToDatabase();
    const body = await req.json();

    const existing = await Milestone.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Milestone not found" }, { status: 404 });
    }

    if (body.status && body.status !== existing.status) {
      existing.status = body.status;
      if (body.status === "Completed") {
        existing.completedAt = new Date();
        await Activity.create({
          title: "Milestone Completed",
          description: `Milestone "${existing.title}" completed`,
          projectId: existing.projectId,
          type: "Milestone Completed",
        });
      }
    }

    if (body.title) existing.title = body.title.trim();
    if (body.description !== undefined) existing.description = body.description.trim();
    if (body.dueDate) existing.dueDate = new Date(body.dueDate);

    await existing.save();

    return NextResponse.json(existing);
  } catch (error) {
    console.error("[PUT /api/milestones/:id]", error);
    return NextResponse.json(
      { error: "Failed to update milestone" },
      { status: 500 }
    );
  }
}

// DELETE /api/milestones/[id] — deletes a milestone record.
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid milestone ID" }, { status: 400 });
    }

    await connectToDatabase();
    const item = await Milestone.findByIdAndDelete(id);

    if (!item) {
      return NextResponse.json({ error: "Milestone not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Milestone deleted" });
  } catch (error) {
    console.error("[DELETE /api/milestones/:id]", error);
    return NextResponse.json(
      { error: "Failed to delete milestone" },
      { status: 500 }
    );
  }
}

