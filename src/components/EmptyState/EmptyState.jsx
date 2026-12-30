// eslint-disable-next-line react/prop-types
const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="card-surface flex flex-col items-center justify-center px-6 py-14 text-center">
      {Icon && (
        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-stone-100 text-stone-500">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <h2 className="text-base font-semibold text-stone-900">{title}</h2>
      <p className="mt-1.5 max-w-xs text-sm text-stone-500">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;
