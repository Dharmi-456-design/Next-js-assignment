import { NextResponse } from "next/server";
import connectToDatabase, { isValidObjectId } from "@/lib/db";
import { Payment, Activity } from "@/models";

// PUT /api/payments/[id] — updates payment status or details and logs successful receipts.
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid payment ID" }, { status: 400 });
    }

    await connectToDatabase();
    const body = await req.json();

    const existing = await Payment.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    if (body.status && body.status !== existing.status) {
      existing.status = body.status;
      if (body.status === "Successful") {
        await Activity.create({
          title: "Payment Cleared",
          description: `Marked ₹${existing.amount.toLocaleString("en-IN")} (${existing.method}) as Successful`,
          projectId: existing.projectId,
          clientId: existing.clientId,
          type: "Payment Received",
        });
      }
    }

    if (body.reference !== undefined) existing.reference = body.reference.trim();
    if (body.notes !== undefined) existing.notes = body.notes.trim();

    await existing.save();

    const updated = await Payment.findById(id)
      .populate("clientId", "name company")
      .populate("projectId", "title");

    return NextResponse.json(updated);
  } catch (error) {
    console.error("[PUT /api/payments/:id]", error);
    return NextResponse.json(
      { error: "Failed to update payment" },
      { status: 500 }
    );
  }
}

// DELETE /api/payments/[id] — deletes a payment record.
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid payment ID" }, { status: 400 });
    }

    await connectToDatabase();
    const payment = await Payment.findByIdAndDelete(id);

    if (!payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Payment deleted" });
  } catch (error) {
    console.error("[DELETE /api/payments/:id]", error);
    return NextResponse.json(
      { error: "Failed to delete payment" },
      { status: 500 }
    );
  }
}
