import type { CaseStudy } from "@/content/case-studies";

interface VisualProps {
  readonly slug: CaseStudy["slug"];
}

export function CaseStudyPreview({ slug }: VisualProps) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-border bg-background p-4 sm:p-5"
      aria-hidden="true"
    >
      <CaseStudyComparisonScene slug={slug} mode="after" compact />
    </div>
  );
}

export function CaseStudyComparisonScene({
  slug,
  mode,
  compact = false,
}: VisualProps & { readonly mode: "before" | "after"; readonly compact?: boolean }) {
  if (slug === "dompetkita") {
    if (mode === "before") {
      return (
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-semibold text-foreground">
              DompetKita (Alur Lama)
            </span>
            <span className="text-muted">14 kolom sekaligus</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border p-2">
              <span className="block text-[11px] text-muted">Nama Lengkap</span>
              <span className="mt-1 block h-2.5 w-4/5 rounded bg-foreground/15" />
            </div>
            <div className="rounded-lg border border-border p-2">
              <span className="block text-[11px] text-muted">Nomor KTP</span>
              <span className="mt-1 block h-2.5 w-3/4 rounded bg-foreground/15" />
            </div>
            <div className="rounded-lg border border-border p-2">
              <span className="block text-[11px] text-muted">Alamat Domisili</span>
              <span className="mt-1 block h-2.5 w-full rounded bg-foreground/15" />
            </div>
            <div className="rounded-lg border border-border p-2">
              <span className="block text-[11px] text-muted">Kontak Darurat</span>
              <span className="mt-1 block h-2.5 w-2/3 rounded bg-foreground/15" />
            </div>
          </div>
          <div className="rounded-lg border border-border p-2 text-muted">
            Unggah swafoto + NPWP + slip gaji pada halaman yang sama
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3 text-xs">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <span className="font-semibold text-foreground">
            DompetKita Onboarding
          </span>
          <span className="font-semibold text-accent">Langkah 1 dari 3</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-1.5 rounded-full bg-accent" />
          <div className="h-1.5 rounded-full bg-border" />
          <div className="h-1.5 rounded-full bg-border" />
        </div>
        <div className="rounded-xl border border-border p-3">
          <span className="block font-medium text-foreground">
            Nomor Ponsel Aktif
          </span>
          <span className="mt-1 block text-muted">
            Verifikasi cepat dengan satu kode OTP
          </span>
        </div>
        {!compact ? (
          <div className="flex items-center justify-between pt-1">
            <span className="text-muted">Estimasi selesai: 2,5 menit</span>
            <span className="rounded-full bg-accent px-3 py-1 font-semibold text-background">
              Lanjutkan
            </span>
          </div>
        ) : null}
      </div>
    );
  }

  if (slug === "kirimcepat") {
    if (mode === "before") {
      return (
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-semibold text-foreground">
              Pemesanan Chat Manual
            </span>
            <span className="text-muted">Tanpa validasi alamat</span>
          </div>
          <div className="rounded-xl border border-border p-2.5 text-muted">
            &ldquo;Admin, mau kirim 3 dus ke Bandung besok pagi ya.&rdquo;
          </div>
          <div className="rounded-xl border border-border bg-foreground/5 p-2.5 text-foreground">
            &ldquo;Baik kak, mohon ketik ulang alamat lengkap &amp; kode posnya.&rdquo;
          </div>
          <div className="rounded-xl border border-border p-2.5 text-muted">
            Catatan resi disalin manual ke spreadsheet admin
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3 text-xs">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <span className="font-semibold text-foreground">
            KirimCepat Dispatch
          </span>
          <span className="font-semibold text-accent">Resi #KC-4082</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-border p-2.5">
            <span className="block text-muted">Rute</span>
            <span className="font-semibold text-foreground">
              Jakarta Selatan → Bandung
            </span>
          </div>
          <div className="rounded-xl border border-border p-2.5">
            <span className="block text-muted">Status Terkini</span>
            <span className="font-semibold text-accent">Dijemput Kurir</span>
          </div>
        </div>
        {!compact ? (
          <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2">
            <span className="text-muted">Alamat &amp; berat tervalidasi otomatis</span>
            <span className="font-semibold text-foreground">3 menit</span>
          </div>
        ) : null}
      </div>
    );
  }

  if (mode === "before") {
    return (
      <div className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <span className="font-semibold text-foreground">
            Penjualan via DM Sosial Media
          </span>
          <span className="text-muted">Stok dicek manual</span>
        </div>
        <div className="rounded-xl border border-border p-2.5 text-muted">
          &ldquo;Kak, kain tenun warna senja masih ada? Harganya berapa?&rdquo;
        </div>
        <div className="rounded-xl border border-border bg-foreground/5 p-2.5 text-foreground">
          &ldquo;Sebentar kak, admin cek gudang dulu lalu kirim nomor rekening.&rdquo;
        </div>
        <div className="rounded-xl border border-border p-2.5 text-muted">
          Konfirmasi transfer menunggu tangkapan layar pembeli
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <span className="font-semibold text-foreground">
          Katalog Tenun Senja
        </span>
        <span className="font-semibold text-accent">Stok Real-time</span>
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-border p-2.5">
        <svg
          viewBox="0 0 64 48"
          className="h-12 w-16 shrink-0 rounded-lg border border-border"
          role="presentation"
        >
          <rect width="64" height="48" className="fill-foreground/5" />
          <path
            d="M8 34 L22 18 L34 28 L46 14 L56 34 Z"
            className="fill-accent/25"
          />
          <circle cx="48" cy="12" r="4" className="fill-accent" />
        </svg>
        <div className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-foreground">
            Selendang Tenun Ikat Senja
          </span>
          <span className="block text-muted">
            Pembayaran otomatis QRIS &amp; Virtual Account
          </span>
        </div>
      </div>
      {!compact ? (
        <div className="flex items-center justify-between pt-1">
          <span className="text-muted">Checkout langsung tanpa tunggu DM</span>
          <span className="rounded-full bg-accent px-3 py-1 font-semibold text-background">
            Pesan Sekarang
          </span>
        </div>
      ) : null}
    </div>
  );
}
