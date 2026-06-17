interface HeaderProps {
  favoritesCount: number;
}

function HeartIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M20.4 5.7c-1.8-2-4.8-2.1-6.7-.2L12 7.2l-1.7-1.7c-1.9-1.9-4.9-1.8-6.7.2-1.7 2-1.5 5 .4 6.9l8 7.7 8-7.7c1.9-1.9 2.1-4.9.4-6.9Z"
        fill={filled ? "#FF7FA0" : "none"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M12 12.3a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Zm7 8.2a7 7 0 0 0-14 0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        d="M5 7h14M5 12h14M5 17h14"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="m21 21-4.2-4.2M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function Header({ favoritesCount }: HeaderProps) {
  return (
    <header className="relative z-20 border-b border-[#2F2926]/10 bg-[#FFFDF6]/82 backdrop-blur-xl">
      <div className="mx-auto max-w-[1330px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-5 sm:h-[92px]">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#2F2926]/10 bg-white/60 text-[#2F2926] lg:hidden"
            aria-label="Menu"
          >
            <MenuIcon />
          </button>

          <a href="#top" className="min-w-fit">
            <span className="block font-serif text-[32px] leading-[0.9] text-[#2F2926] sm:text-[44px]">
              darkkick<span className="relative -top-3 text-[22px] text-[#FF7FA0]">*</span>
            </span>
            <span className="hidden text-[15px] font-semibold tracking-[0.04em] text-[#FF7FA0] sm:block">
              Beauty Price Scout
            </span>
          </a>

          <nav className="hidden flex-1 justify-center gap-10 text-[14px] font-semibold text-[#2F2926] lg:flex">
            <a href="#search" className="transition hover:text-[#FF7FA0]">
              Szukaj
            </a>
            <a href="#categories" className="transition hover:text-[#FF7FA0]">
              Kategorie
            </a>
            <a href="#comparison" className="transition hover:text-[#FF7FA0]">
              Porównania
            </a>
            <a href="#alerts" className="transition hover:text-[#FF7FA0]">
              Alerty cenowe
            </a>
          </nav>

          <div className="hidden h-12 w-[430px] items-center gap-3 rounded-full border border-[#2F2926]/10 bg-white/76 px-5 text-[14px] text-[#2F2926]/42 shadow-[0_10px_40px_rgba(47,41,38,0.04)] xl:flex">
            <SearchIcon />
            Szukaj produktów, marek, kategorii...
          </div>

          <div className="flex items-center gap-2 text-[#2F2926] sm:gap-4">
            <button
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-[#FFF0F3]"
              aria-label="Ulubione"
            >
              <HeartIcon filled={favoritesCount > 0} />
              {favoritesCount > 0 ? (
                <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-[#FF7FA0] px-1 text-[11px] font-bold text-white">
                  {favoritesCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              className="hidden h-11 w-11 place-items-center rounded-full transition hover:bg-[#FFF0F3] sm:grid"
              aria-label="Konto"
            >
              <UserIcon />
            </button>
          </div>
        </div>

        <div className="pb-5 lg:hidden">
          <div className="flex h-12 items-center gap-3 rounded-full border border-[#2F2926]/10 bg-white/78 px-5 text-[14px] text-[#2F2926]/45">
            <SearchIcon />
            Szukaj produktów, marek...
            <span className="ml-auto text-[#2F2926]">
              <SearchIcon />
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
