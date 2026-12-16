// الهيدر والفوتر والروبوت للموقع بس (الداشبورد ليه layout تاني)
export default function SiteShell({ skip, header, footer, extras, children }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-button focus:px-4 focus:py-2 focus:text-buttontext">{skip}</a>
      {header}
      <main id="main">{children}</main>
      {footer}
      {extras}
    </>
  );
}
