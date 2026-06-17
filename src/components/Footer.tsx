export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1330px] flex-col gap-5 px-4 pb-8 pt-4 text-[13px] text-[#2F2926]/62 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
      <p className="font-serif text-3xl text-[#2F2926]">darkkick</p>
      <p>© 2026 darkkick.com</p>
      <nav className="flex flex-wrap gap-x-8 gap-y-2">
        <a href="#top" className="hover:text-[#FF7FA0]">
          O nas
        </a>
        <a href="#comparison" className="hover:text-[#FF7FA0]">
          Jak to działa?
        </a>
        <a href="#alerts" className="hover:text-[#FF7FA0]">
          Kontakt
        </a>
        <a href="/privacy" className="hover:text-[#FF7FA0]">
          FAQ
        </a>
      </nav>
    </footer>
  );
}
