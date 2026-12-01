export interface DetailPaketInput {
  kebaya_id: number;
  jumlah: number;
}

export interface CreatePaketBundlingInput {
  nama_paket: string;
  deskripsi?: string;
  harga_paket: number;
  status_aktif?: boolean;
  items: DetailPaketInput[];
}

export interface DetailPaketItem {
  id: number;
  paket_id: number;
  kebaya_id: number;
  jumlah: number;
}

export interface PaketBundling {
  id: number;
  nama_paket: string;
  deskripsi: string | null;
  harga_paket: number;
  status_aktif: boolean;
  created_at: string;
  updated_at: string;
  detail_paket: DetailPaketItem[];
}
