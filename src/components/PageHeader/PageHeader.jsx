// eslint-disable-next-line react/prop-types
const PageHeader = ({ eyebrow, title, description, children }) => (
  <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className={`page-title ${eyebrow ? 'mt-2' : ''}`}>{title}</h1>
      {description && (
        <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-stone-600">{description}</p>
      )}
    </div>
    {children && <div className="flex shrink-0 flex-wrap items-center gap-3">{children}</div>}
  </div>
);

export default PageHeader;
