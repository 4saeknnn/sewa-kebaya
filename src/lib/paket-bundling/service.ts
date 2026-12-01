import type { CreatePaketBundlingInput, PaketBundling } from "./types";

// TODO: Ganti penyimpanan sementara ini dengan Prisma Client (`prisma.paket_bundling` & `prisma.detail_paket`)
// setelah Anggota 1 melakukan push `prisma/schema.prisma` ke branch `main`.
const paketStore: PaketBundling[] = [];
let nextPaketId = 1;
let nextDetailId = 1;

export async function listPaketBundling(onlyAktif?: boolean): Promise<PaketBundling[]> {
  if (onlyAktif) {
    return paketStore.filter((paket) => paket.status_aktif);
  }
  return paketStore;
}

export async function createPaketBundling(
  input: CreatePaketBundlingInput
): Promise<PaketBundling> {
  const now = new Date().toISOString();
  const paketId = nextPaketId++;

  const newPaket: PaketBundling = {
    id: paketId,
    nama_paket: input.nama_paket,
    deskripsi: input.deskripsi ?? null,
    harga_paket: input.harga_paket,
    status_aktif: input.status_aktif ?? true,
    created_at: now,
    updated_at: now,
    detail_paket: input.items.map((item) => ({
      id: nextDetailId++,
      paket_id: paketId,
      kebaya_id: item.kebaya_id,
      jumlah: item.jumlah,
    })),
  };

  paketStore.push(newPaket);
  return newPaket;
}
