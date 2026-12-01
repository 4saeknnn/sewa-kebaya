import { NextRequest, NextResponse } from "next/server";
import {
  createPaketBundling,
  listPaketBundling,
} from "@/lib/paket-bundling/service";
import { validateCreatePaketBundling } from "@/lib/paket-bundling/validation";

export async function GET(request: NextRequest) {
  try {
    const aktifParam = request.nextUrl.searchParams.get("aktif");
    const onlyAktif = aktifParam === "true";

    const data = await listPaketBundling(onlyAktif);
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("GET /api/paket-bundling error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data paket bundling." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = validateCreatePaketBundling(body);

    if (!validation.success || !validation.data) {
      return NextResponse.json(
        {
          message: "Validasi gagal.",
          errors: validation.errors ?? ["Data tidak valid."],
        },
        { status: 400 }
      );
    }

    const created = await createPaketBundling(validation.data);
    return NextResponse.json(
      {
        message: "Paket bundling berhasil dibuat.",
        data: created,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/paket-bundling error:", error);
    return NextResponse.json(
      { message: "Gagal membuat paket bundling." },
      { status: 500 }
    );
  }
}
