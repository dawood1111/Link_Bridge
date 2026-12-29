// The bar on top of every page of the demo.
export function DemoBar({ router }) {
  const link = "min-h-10 underline underline-offset-3 text-[#FFC94A]";
  const go = (path) => () => router.navigate(path);
  return (
    <div
      role="region"
      aria-label="Demo"
      className="flex flex-wrap items-center justify-center gap-x-5 max-sm:gap-x-4 px-3 py-1 bg-ink text-white text-[15px]"
    >
      <span>
        Demo with sample data.
        <span className="max-sm:hidden"> Nothing leaves your browser.</span>
      </span>
      <button type="button" className={link} onClick={go("/")}>
        Home
      </button>
      <button type="button" className={link} onClick={go("/MainPage/HomePage")}>
        Projects
      </button>
      <button type="button" className={link} onClick={go("/MainPage/Projects")}>
        Quotations
      </button>
      <a href="../../" className={`${link} inline-flex items-center`}>
        Portfolio
      </a>
    </div>
  );
}
