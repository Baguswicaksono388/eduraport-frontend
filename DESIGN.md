# EduRaport Frontend Design System (`DESIGN.md`)

**Arah Visual:** *Prospektus & Buku Induk Akademik* — tenang, presisi, tepercaya, dengan kerapian mobile setara aplikasi native (`apple` safe-area/tab rhythm + `notion`/`linear.app` hairline density + `stripe` tabular numbers).

---

## 1. Color Tokens

Selalu gunakan token CSS di `apps/web/app/assets/css/main.css` (bukan raw hex / `zinc-*` acak di komponen baru):

| Token | Light | Dark | Pemakaian |
|---|---|---|---|
| `--bg` | `#F7F6F1` | `#0D1117` | Latar halaman utama (kertas arsip) |
| `--panel` | `#FDFCF9` | `#131820` | Card, header, bottom nav, modal |
| `--panel2` | `#EFECE4` | `#1A202B` | Hover surface, chip netral, input subtle |
| `--line` | `#DEDAD0` | `#252D3D` | Border hairline 1px |
| `--color-primary` | `#0F2942` | `#3B82F6` | Sidebar, tombol utama, brand anchor |
| `--color-accent` | `#1D4ED8` | `#60A5FA` | Active state, focus ring, link |
| `--text` | `#0F172A` | `#F1F5F9` | Teks utama |
| `--muted` | `#475569` | `#94A3B8` | Teks sekunder (kontras ≥ 4.5:1) |
| `--green` / `--amber` / `--red` | `#047857` / `#B45309` / `#B91C1C` | `#10B981` / `#F59E0B` / `#EF4444` | Status hadir, peringatan, tunggakan |

**PWA Manifest:** `theme_color: '#0F2942'`, `background_color: '#F7F6F1'`, `display: 'standalone'`.

---

## 2. Typography

- **Heading / Brand:** `Bitter` (`font-serif`)
- **UI & Body:** `Public Sans` (`font-sans`)
- **Angka, NISN, Tagihan, TA:** `JetBrains Mono` (`font-mono tabular-nums`)
- **Aturan Mobile:**
  - Input form/search di mobile **wajib ≥ 16px** (`text-base sm:text-xs` atau `sm:text-sm`) agar iOS Safari tidak auto-zoom saat fokus.
  - Hindari teks informasi utama di bawah `11px`.

---

## 3. Mobile PWA Standards

- **Viewport:** `viewport-fit=cover` wajib aktif di `app.head.meta`.
- **Viewport Height:** Gunakan `min-h-dvh` (bukan `min-h-screen`) untuk shell utama.
- **Safe Area:** Header sticky pakai `env(safe-area-inset-top, 0px)`; bottom nav, floating prompt, dan padding bawah `<main>` pakai `env(safe-area-inset-bottom, 0px)`.
- **Touch Target:** Semua tombol kontrol mobile & icon-only button minimal **44×44px** (`min-h-[44px] min-w-[44px]`).
- **Accessibility:** Setiap icon-only button wajib punya `aria-label`. Focus ring (`:focus-visible`) tidak boleh dihapus.
- **Motion & Scroll:**
  - Drawer mobile pakai `<Transition>` slide-in + backdrop fade, lock body scroll saat terbuka, dan auto-close saat route berubah.
  - Gunakan `overscroll-behavior-y: contain` pada `body` dan hormati `prefers-reduced-motion: reduce`.
  - Sembunyikan scrollbar di perangkat sentuh (`@media (pointer: coarse)`).
- **Bottom Navigation:** Maksimal **5 item** via `AppBottomNav` (`<lg`). Spacing `<main>` mobile: `p-4 sm:p-6 md:p-8`.

---

## 4. Visual Consistency (Anti-Drift)

- Hindari mencampur gaya generic `bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl` atau gradien dekoratif di komponen operasional — gunakan `#FDFCF9` / `#131820`, border hairline `#DEDAD0` / `#252D3D`, dan radius konsisten (`rounded-md` / `rounded-lg` / `rounded-xl`).
- Gunakan ikon `lucide-vue-next` (SVG), **jangan** pakai emoji sebagai ikon UI.

---

## 5. Microcopy Rules (`humanizer`)

- Tulis pendek, langsung ke fungsi, tanpa jargon teknis (`PWA`, `sync`) di UI orang tua/guru.
- Hapus badge/chip marketing di dalam modal operasional atau install prompt.
- Header mobile menampilkan **judul halaman aktif**, bukan slogan brand statis.
- Contoh:
  - `"Pasang EduRaport PWA"` → **`"Pasang EduRaport"`**
  - `"Akses instan dari layar HP tanpa buka browser, lebih cepat & hemat kuota."` → **`"Buka langsung dari layar utama HP."`**
  - `"Koneksi kembali terhubung. Data siap disinkronkan."` → **`"Kembali online."`**
