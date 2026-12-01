import type { CreatePaketBundlingInput, DetailPaketInput } from "./types";

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors?: string[];
}

export function validateCreatePaketBundling(
  body: unknown
): ValidationResult<CreatePaketBundlingInput> {
  if (!body || typeof body !== "object") {
    return { success: false, errors: ["Request body harus berupa JSON object."] };
  }

  const payload = body as Record<string, unknown>;
  const errors: string[] = [];

  if (
    typeof payload.nama_paket !== "string" ||
    payload.nama_paket.trim().length < 3
  ) {
    errors.push("nama_paket wajib diisi (minimal 3 karakter).");
  }

  if (
    typeof payload.harga_paket !== "number" ||
    Number.isNaN(payload.harga_paket) ||
    payload.harga_paket <= 0
  ) {
    errors.push("harga_paket harus berupa angka lebih dari 0.");
  }

  if (
    payload.deskripsi !== undefined &&
    payload.deskripsi !== null &&
    typeof payload.deskripsi !== "string"
  ) {
    errors.push("deskripsi harus berupa string.");
  }

  if (
    payload.status_aktif !== undefined &&
    typeof payload.status_aktif !== "boolean"
  ) {
    errors.push("status_aktif harus berupa boolean.");
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    errors.push("items wajib diisi minimal 1 kebaya.");
  } else {
    payload.items.forEach((item, index) => {
      if (!item || typeof item !== "object") {
        errors.push(`items[${index}] harus berupa object.`);
        return;
      }
      const detail = item as Record<string, unknown>;
      if (
        typeof detail.kebaya_id !== "number" ||
        !Number.isInteger(detail.kebaya_id) ||
        detail.kebaya_id <= 0
      ) {
        errors.push(`items[${index}].kebaya_id harus berupa integer positif.`);
      }
      if (
        typeof detail.jumlah !== "number" ||
        !Number.isInteger(detail.jumlah) ||
        detail.jumlah <= 0
      ) {
        errors.push(`items[${index}].jumlah harus berupa integer lebih dari 0.`);
      }
    });
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      nama_paket: (payload.nama_paket as string).trim(),
      deskripsi:
        typeof payload.deskripsi === "string"
          ? payload.deskripsi.trim()
          : undefined,
      harga_paket: payload.harga_paket as number,
      status_aktif:
        typeof payload.status_aktif === "boolean" ? payload.status_aktif : true,
      items: payload.items as DetailPaketInput[],
    },
  };
}
