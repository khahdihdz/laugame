import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-6xl font-black text-accent">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">Không tìm thấy món này trong nồi</h1>
      <p className="mx-auto mt-2 max-w-md text-muted">
        Trang hoặc game bạn tìm không tồn tại, đã bị gỡ, hoặc đường link bị gõ sai.
        Thử tìm lại bằng ô tìm kiếm bên dưới nhé.
      </p>
      <form action="/tim-kiem" method="get" role="search" className="mx-auto mt-6 flex max-w-md">
        <label className="sr-only" htmlFor="notfound-search">Tìm game</label>
        <input
          id="notfound-search"
          name="q"
          type="search"
          placeholder="Tìm game… (gõ không dấu cũng được)"
          className="min-h-12 w-full min-w-0 rounded-l-xl border border-line bg-surface px-4 text-ink placeholder:text-muted"
        />
        <button type="submit" className="min-h-12 shrink-0 rounded-r-xl bg-accent px-5 font-bold text-accentink">
          Tìm
        </button>
      </form>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-6 font-bold hover:bg-surface2"
      >
        Về trang chủ Lẩu Game
      </Link>
    </div>
  );
}
