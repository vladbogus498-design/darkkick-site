export function Header() {
  return (
    <header className="border-b border-[#333333]/10 bg-[#FFFDF6]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="font-serif text-[26px] font-semibold leading-none text-[#333333] sm:text-[32px]"
        >
          darkkick.com
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#333333]/70 sm:flex">
          <a className="transition hover:text-[#D86B7B]" href="#produkty">
            Produkty
          </a>
          <a className="transition hover:text-[#D86B7B]" href="#sklepy">
            Sklepy
          </a>
          <a className="transition hover:text-[#D86B7B]" href="#kontakt">
            Kontakt
          </a>
        </nav>
      </div>
    </header>
  );
}
