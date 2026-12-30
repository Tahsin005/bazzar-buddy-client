// eslint-disable-next-line react/prop-types
const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
      {Icon && (
        <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sun-soft text-stone-800">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <h2 className="font-display text-[1.6rem] font-medium leading-tight tracking-[-0.015em] text-stone-900">
        {title}
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-600">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
};

export default EmptyState;
