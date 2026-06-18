"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "Возможности", href: "#features" },
  { label: "Интерфейс", href: "#screenshots" },
  { label: "Скачать", href: "#download" },
];

const features = [
  {
    title: "Приватность по умолчанию",
    text: "Сквозное шифрование, исчезающие сообщения и локальные ключи без лишних настроек.",
    stat: "E2E",
  },
  {
    title: "Команды без шума",
    text: "Темы, быстрые ответы, закрепы и умные пространства для проектов, друзей и комьюнити.",
    stat: "0 ms",
  },
  {
    title: "Премиальный фокус",
    text: "Тихие уведомления, ночной интерфейс и аккуратные жесты, которые не отвлекают от разговора.",
    stat: "24/7",
  },
  {
    title: "Безопасный обмен",
    text: "Файлы, голосовые, медиа и ссылки защищены тем же приватным контуром, что и сообщения.",
    stat: "4K",
  },
];

const messages = [
  { who: "Ava", text: "Закрытый канал готов. Ключи обновились автоматически.", align: "left" },
  { who: "You", text: "Отлично. Запускаем Dark Room для команды.", align: "right" },
  { who: "Mika", text: "Вижу файлы, доступ только у ядра проекта.", align: "left" },
];

const screenshots = [
  {
    label: "Dark Room",
    title: "Чаты",
    lines: ["Private launch", "Design vault", "Voice sync"],
  },
  {
    label: "Encrypted",
    title: "Диалог",
    lines: ["Signal locked", "Media hidden", "Timer 04:12"],
  },
  {
    label: "Command",
    title: "Профиль",
    lines: ["Stealth mode", "Trusted devices", "Key rotation"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.72, ease: "easeOut" },
} as const;

function Logo() {
  return (
    <a href="#" className="flex items-center gap-3" aria-label="Darkkick home">
      <span className="grid size-10 place-items-center rounded-xl bg-[#A020F0] text-lg font-black text-white shadow-[0_0_40px_rgba(160,32,240,0.55)]">
        D
      </span>
      <span className="text-lg font-semibold tracking-wide">Darkkick</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-5"
      >
        <Logo />

        <nav className="hidden items-center gap-8 text-sm text-white/72 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#download"
          className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#A020F0] hover:text-white md:inline-flex"
        >
          Получить доступ
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="glass grid size-11 place-items-center rounded-xl md:hidden"
          aria-label="Открыть меню"
          aria-expanded={open}
        >
          <span className="relative block h-4 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-white transition ${open ? "top-2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-5 rounded-full bg-white transition ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-white transition ${open ? "top-2 -rotate-45" : "top-4"}`} />
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-3 flex max-w-7xl flex-col gap-2 rounded-2xl p-3 md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-white/78 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function HeroPhone() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44, rotate: 4 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-[360px] lg:max-w-[410px]"
    >
      <div className="absolute -inset-8 rounded-[3rem] bg-[#A020F0]/25 blur-3xl" />
      <div className="glass-deep noise purple-ring relative overflow-hidden rounded-[2.2rem] p-3">
        <div className="rounded-[1.65rem] border border-white/10 bg-black/58 p-4">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-[#A020F0]">Dark Room</p>
              <h3 className="mt-1 text-xl font-semibold">Launch team</h3>
            </div>
            <div className="size-10 rounded-full border border-white/15 bg-white/10" />
          </div>

          <div className="space-y-3">
            {messages.map((message, index) => (
              <motion.div
                key={message.text}
                initial={{ opacity: 0, x: message.align === "right" ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + index * 0.16, duration: 0.42 }}
                className={`max-w-[82%] rounded-2xl border px-4 py-3 ${
                  message.align === "right"
                    ? "ml-auto border-[#A020F0]/40 bg-[#A020F0]/24"
                    : "border-white/10 bg-white/9"
                }`}
              >
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/42">
                  {message.who}
                </p>
                <p className="text-sm leading-relaxed text-white/86">{message.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/7 p-3">
            <div className="mb-3 flex items-center justify-between text-xs text-white/46">
              <span>Encrypted upload</span>
              <span>86%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "24%" }}
                animate={{ width: "86%" }}
                transition={{ duration: 1.5, delay: 0.65, ease: "easeOut" }}
                className="h-full rounded-full bg-[#A020F0] shadow-[0_0_26px_rgba(160,32,240,0.9)]"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Header />

      <section className="relative px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:pb-28 lg:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="glass mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-white/76"
            >
              <span className="size-2 rounded-full bg-[#A020F0] shadow-[0_0_18px_#A020F0]" />
              Messenger for private circles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance max-w-4xl text-5xl font-semibold leading-[0.96] tracking-normal text-white sm:text-6xl lg:text-7xl"
            >
              Darkkick
              <span className="block bg-gradient-to-r from-white via-[#D8A8FF] to-[#A020F0] bg-clip-text text-transparent">
                приватный мессенджер нового класса
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-7 max-w-2xl text-lg leading-8 text-white/66 sm:text-xl"
            >
              Атмосферное пространство для переписки, файлов и закрытых команд.
              Минимум шума, максимум контроля, премиальная темная эстетика.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#download"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#A020F0] px-7 text-base font-semibold text-white shadow-[0_18px_60px_rgba(160,32,240,0.42)] transition hover:scale-[1.02] hover:bg-[#b13cff]"
              >
                Скачать Darkkick
              </a>
              <a
                href="#screenshots"
                className="glass inline-flex min-h-14 items-center justify-center rounded-full px-7 text-base font-semibold text-white/86 transition hover:bg-white/12"
              >
                Смотреть интерфейс
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-3"
            >
              {["256-bit", "Private AI", "Cross-device"].map((item) => (
                <div key={item} className="glass rounded-2xl px-3 py-4 text-center">
                  <p className="text-sm font-semibold text-white">{item}</p>
                  <p className="mt-1 text-xs text-white/46">secured</p>
                </div>
              ))}
            </motion.div>
          </div>

          <HeroPhone />
        </div>
      </section>

      <section id="features" className="px-4 py-20 sm:px-6 lg:py-28">
        <motion.div {...fadeUp} className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#A020F0]">
                Features
              </p>
              <h2 className="text-balance mt-4 max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl">
                Все, что нужно закрытому общению
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/58">
              Darkkick ощущается как приватный клуб: быстрый, тихий, защищенный и визуально цельный.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.58, delay: index * 0.08 }}
                className="glass group rounded-3xl p-6 transition hover:-translate-y-1 hover:border-[#A020F0]/45"
              >
                <div className="mb-8 inline-flex rounded-2xl border border-[#A020F0]/35 bg-[#A020F0]/14 px-3 py-2 text-sm font-bold text-[#E8C9FF]">
                  {feature.stat}
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/58">{feature.text}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="screenshots" className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#A020F0]">
              Screenshots
            </p>
            <h2 className="text-balance mt-4 text-4xl font-semibold tracking-normal sm:text-5xl">
              Интерфейс, который выглядит дорого даже в тишине
            </h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {screenshots.map((screen, index) => (
              <motion.div
                key={screen.label}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.68, delay: index * 0.11 }}
                className="glass-deep noise min-h-[460px] overflow-hidden rounded-[2rem] p-4"
              >
                <div className="flex h-full flex-col rounded-[1.45rem] border border-white/10 bg-black/44 p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#A020F0]/35 bg-[#A020F0]/16 px-3 py-1 text-xs font-semibold text-[#E3B9FF]">
                      {screen.label}
                    </span>
                    <span className="size-9 rounded-full bg-white/10" />
                  </div>
                  <h3 className="mt-8 text-3xl font-semibold">{screen.title}</h3>
                  <div className="mt-7 space-y-3">
                    {screen.lines.map((line, lineIndex) => (
                      <div
                        key={line}
                        className="rounded-2xl border border-white/10 bg-white/7 p-4"
                      >
                        <div className="mb-3 flex items-center gap-3">
                          <span className="size-8 rounded-full bg-[#A020F0]/30" />
                          <span className="text-sm font-medium text-white/82">{line}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10">
                          <div
                            className="h-2 rounded-full bg-[#A020F0]"
                            style={{ width: `${72 - lineIndex * 12}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto grid grid-cols-3 gap-2 pt-8">
                    {[0, 1, 2].map((item) => (
                      <span key={item} className="h-16 rounded-2xl bg-white/8" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className="px-4 py-20 sm:px-6 lg:py-28">
        <motion.div
          {...fadeUp}
          className="glass-deep noise mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_0.82fr] lg:p-12"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#A020F0]">
              Download
            </p>
            <h2 className="text-balance mt-5 max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl">
              Запускай приватные разговоры с любого устройства
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/62">
              Darkkick готов для iOS, Android, macOS, Windows и Web. Единый аккаунт,
              синхронизация устройств и защищенный доступ без компромиссов.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {["App Store", "Google Play", "Desktop"].map((store) => (
                <a
                  key={store}
                  href="#"
                  className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-white/14 bg-white/9 px-6 font-semibold text-white transition hover:border-[#A020F0]/55 hover:bg-[#A020F0]/18"
                >
                  {store}
                </a>
              ))}
            </div>
          </div>

          <div className="grid content-end gap-4 sm:grid-cols-2">
            {["Private key", "Stealth lock", "Cloud sync", "No noise"].map((item) => (
              <div key={item} className="rounded-3xl border border-white/12 bg-black/24 p-5">
                <span className="mb-8 block size-11 rounded-2xl bg-[#A020F0]/28 purple-ring" />
                <p className="text-lg font-semibold">{item}</p>
                <p className="mt-2 text-sm text-white/48">Included in Darkkick</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="px-4 pb-10 pt-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/48 md:flex-row md:items-center md:justify-between">
          <Logo />
          <p>© 2026 Darkkick. Premium private messenger.</p>
          <div className="flex gap-5">
            <a href="#" className="transition hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
            <a href="#" className="transition hover:text-white">
              Support
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
