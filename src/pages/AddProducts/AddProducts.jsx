import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiImage } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { getFieldErrors } from '../../utils/errors';
import { loadCategories } from '../../utils/categories';
import { isValidPriceInput, normalizePriceInput } from '../../utils/price';
import { formatMoney } from '../../utils/format';
import Loader from '../../components/Loader/Loader';
import { FieldError, FormAlert } from '../../components/FormField/FormField';

const initialForm = {
  name: '',
  image: '',
  description: '',
  price: '',
};

const AddProducts = () => {
  const [formData, setFormData] = useState(initialForm);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isProductAdding, setIsProductAdding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    loadCategories()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch((error) => {
        if (!active) return;
        setCategoriesError(error.message || 'Could not load categories.');
      })
      .finally(() => {
        if (active) setIsCategoriesLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((previous) => ({ ...previous, [name]: '' }));
    }
  };

  const toggleCategory = (categoryId) => {
    setSelectedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId],
    );
    if (fieldErrors.category_ids) {
      setFieldErrors((previous) => ({ ...previous, category_ids: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isProductAdding) return;

    const nextErrors = {};
    if (!isValidPriceInput(formData.price)) {
      nextErrors.price = 'Enter a price of at least $0.01 with up to two decimal places.';
    }
    if (selectedCategories.length === 0) {
      nextErrors.category_ids = 'Select at least one category.';
    }
    setFieldErrors(nextErrors);
    setFormError('');
    if (Object.keys(nextErrors).length > 0) return;

    setIsProductAdding(true);
    try {
      await apiFetch('/product/list/', {
        method: 'POST',
        body: {
          name: formData.name.trim(),
          description: formData.description.trim(),
          image: formData.image.trim(),
          price: normalizePriceInput(formData.price),
          category_ids: selectedCategories,
        },
      });
      toast.success('Product has been listed successfully');
      navigate('/dashboard/my-listings');
    } catch (error) {
      const errors = getFieldErrors(error.data);
      setFieldErrors(errors);
      const hasOnlyFieldErrors = Object.keys(errors).length > 0 && error.status < 500;
      if (!hasOnlyFieldErrors) {
        setFormError(error.message || 'Failed to list the product. Please try again.');
      }
    } finally {
      setIsProductAdding(false);
    }
  };

  const previewPrice = isValidPriceInput(formData.price)
    ? formatMoney(normalizePriceInput(formData.price))
    : null;

  return (
    <section className="container-page animate-page-in py-8 sm:py-12">
      <div className="mx-auto w-full max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            to="/dashboard/my-listings"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition hover:text-stone-900"
          >
            <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to my listings
          </Link>
        </nav>

        <div className="mb-8">
          <p className="eyebrow">New listing</p>
          <h1 className="page-title mt-2">List a product</h1>
          <p className="mt-2.5 max-w-xl text-[15px] text-stone-600">
            Add a clear photo, honest description, and fair price — listings with all three sell
            fastest.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_20rem] lg:gap-8">
          <div className="card-surface p-6 sm:p-8">
            {formError && (
              <div className="mb-6">
                <FormAlert>{formError}</FormAlert>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="label-field">
                  Product name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Vintage leather backpack"
                  className={`input-field ${fieldErrors.name ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
                  aria-invalid={fieldErrors.name ? 'true' : undefined}
                  required
                />
                <FieldError id="name-error">{fieldErrors.name}</FieldError>
              </div>

              <div>
                <label htmlFor="image" className="label-field">
                  Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  id="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/photo.jpg"
                  className={`input-field ${fieldErrors.image ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
                  aria-invalid={fieldErrors.image ? 'true' : undefined}
                  required
                />
                <FieldError id="image-error">{fieldErrors.image}</FieldError>
                <p className="mt-1.5 text-xs text-stone-500">
                  Paste a link to a photo of the item. Square images look best.
                </p>
              </div>

              <div>
                <label htmlFor="description" className="label-field">
                  Description
                </label>
                <textarea
                  name="description"
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the item's condition, size, and details"
                  className={`textarea-field ${fieldErrors.description ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
                  rows="5"
                  required
                ></textarea>
                <FieldError id="description-error">{fieldErrors.description}</FieldError>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="price" className="label-field">
                    Price (USD)
                  </label>
                  <div className="relative">
                    <span
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-stone-400"
                      aria-hidden="true"
                    >
                      $
                    </span>
                    <input
                      type="number"
                      name="price"
                      id="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      inputMode="decimal"
                      className={`input-field pl-8 ${fieldErrors.price ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
                      aria-invalid={fieldErrors.price ? 'true' : undefined}
                      required
                    />
                  </div>
                  <FieldError id="price-error">{fieldErrors.price}</FieldError>
                </div>

                <div>
                  <span className="label-field" id="categories-label">
                    Categories
                  </span>
                  {isCategoriesLoading ? (
                    <div className="flex h-11 items-center">
                      <Loader className="h-5 w-5" />
                    </div>
                  ) : categoriesError ? (
                    <p className="text-sm text-red-600">{categoriesError}</p>
                  ) : (
                    <div
                      className="flex flex-wrap gap-2 py-1"
                      role="group"
                      aria-labelledby="categories-label"
                    >
                      {categories.map((category) => {
                        const isSelected = selectedCategories.includes(category.id);
                        return (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => toggleCategory(category.id)}
                            aria-pressed={isSelected}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${isSelected
                                ? 'border-stone-900 bg-stone-900 text-white'
                                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900'
                              }`}
                          >
                            {category.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  <FieldError>{fieldErrors.category_ids}</FieldError>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-stone-100 pt-6 sm:flex-row sm:justify-end">
                <button
                  type="submit"
                  className="btn-primary sm:px-6"
                  disabled={isProductAdding || isCategoriesLoading}
                >
                  {isProductAdding ? (
                    <Loader className="h-5 w-5 border-white/30 border-t-white" />
                  ) : (
                    <>
                      List product
                      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>


          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card-surface overflow-hidden">
              <div className="aspect-[4/3] w-full bg-stone-100">
                {formData.image ? (
                  <img
                    className="h-full w-full object-cover"
                    src={formData.image}
                    alt="Listing preview"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-stone-400">
                    <FiImage className="h-7 w-7" aria-hidden="true" />
                    <span className="text-xs font-medium">Image preview</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-stone-400">
                  Preview
                </p>
                <p className="mt-1.5 line-clamp-2 text-sm font-bold text-stone-900">
                  {formData.name || 'Product name'}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-600">
                  {formData.description || 'Your description will appear here.'}
                </p>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-stone-100 pt-3">
                  <span className="font-display text-lg font-medium text-stone-900">
                    {previewPrice || '$0.00'}
                  </span>
                  <span className="max-w-[9rem] truncate text-xs font-semibold text-stone-500">
                    {selectedCategories.length > 0
                      ? categories
                        .filter((category) => selectedCategories.includes(category.id))
                        .map((category) => category.name)
                        .join(', ')
                      : 'No categories yet'}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default AddProducts;
