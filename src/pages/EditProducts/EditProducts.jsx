import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { loadCategories } from '../../utils/categories';
import { isValidPriceInput, normalizePriceInput } from '../../utils/price';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';

const EditProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: '',
    price: '',
  });
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [ownerId, setOwnerId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    Promise.all([
      apiFetch(`/product/list/${id}/`, { auth: false, signal: controller.signal }),
      loadCategories(),
    ])
      .then(([productData, categoryData]) => {
        if (!active) return;
        setFormData({
          name: productData.name ?? '',
          image: productData.image ?? '',
          description: productData.description ?? '',
          price: String(productData.price ?? ''),
        });
        setSelectedCategories((productData.categories ?? []).map((category) => category.id));
        setCategories(categoryData);
        setOwnerId(productData.added_by ?? null);
        setLoadError('');
      })
      .catch((error) => {
        if (error?.name === 'AbortError' || !active) return;
        setLoadError(error.status === 404 ? 'Product not found.' : (error.message || 'Could not load this product.'));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const toggleCategory = (categoryId) => {
    setSelectedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((item) => item !== categoryId)
        : [...previous, categoryId],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    if (!isValidPriceInput(formData.price)) {
      toast.error('Enter a price of at least $0.01 with up to two decimal places.');
      return;
    }
    if (selectedCategories.length === 0) {
      toast.error('Select at least one category.');
      return;
    }

    setIsSaving(true);
    try {
      await apiFetch(`/product/list/${id}/`, {
        method: 'PATCH',
        body: {
          name: formData.name.trim(),
          description: formData.description.trim(),
          image: formData.image.trim(),
          price: normalizePriceInput(formData.price),
          category_ids: selectedCategories,
        },
      });
      toast.success('Product details updated successfully');
      navigate(`/products/${id}`);
    } catch (error) {
      toast.error(error.message || 'Could not update the product.');
      setIsSaving(false);
    }
  };

  const deleteProduct = async () => {
    if (isDeleting) return;
    if (!window.confirm('Delete this product? This cannot be undone.')) return;

    setIsDeleting(true);
    try {
      await apiFetch(`/product/list/${id}/`, { method: 'DELETE' });
      toast.success('Product deleted successfully');
      navigate('/dashboard/my-listings');
    } catch (error) {
      toast.error(error.message || 'Could not delete the product.');
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (loadError) {
    return (
      <section className="container-page animate-page-in py-10 sm:py-14">
        <div className="mx-auto w-full max-w-4xl">
          <EmptyState
            icon={null}
            title="Could not load product"
            description={loadError}
            action={
              <Link to="/dashboard/my-listings" className="btn-secondary mt-5">
                Back to my listings
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  const isOwner = ownerId != null && user != null && Number(ownerId) === Number(user.id);
  if (!isOwner) {
    return (
      <section className="container-page animate-page-in py-10 sm:py-14">
        <div className="mx-auto w-full max-w-4xl">
          <EmptyState
            icon={null}
            title="Not allowed"
            description="You can only edit products that you listed."
            action={
              <Link to={`/products/${id}`} className="btn-secondary mt-5">
                Back to product
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="container-page animate-page-in py-10 sm:py-14">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-8">
          <h1 className="page-title">Edit product</h1>
          <p className="mt-2 text-sm text-stone-500">
            Update the listing details below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_18rem]">
          <div className="card-surface p-6 sm:p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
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
                  placeholder="Enter product name"
                  className="input-field"
                  required
                />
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
                  className="input-field"
                  required
                />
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
                  className="textarea-field"
                  rows="4"
                  required
                ></textarea>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="price" className="label-field">
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    name="price"
                    id="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    min="0.01"
                    step="0.01"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <span className="label-field">Categories</span>
                  <div className="max-h-32 space-y-2 overflow-y-auto rounded-lg border border-stone-200 p-3">
                    {categories.map((category) => (
                      <label
                        key={category.id}
                        className="flex cursor-pointer items-center gap-2 text-sm text-stone-700"
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-stone-300 accent-stone-900"
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => toggleCategory(category.id)}
                        />
                        {category.name}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={deleteProduct}
                  className="btn-danger"
                  disabled={isSaving || isDeleting}
                >
                  {isDeleting ? <Loader className="h-5 w-5 border-red-200 border-t-red-600" /> : 'Delete product'}
                </button>
                <button type="submit" className="btn-primary sm:px-6" disabled={isSaving || isDeleting}>
                  {isSaving ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'Save changes'}
                </button>
              </div>
            </form>
          </div>

          <div className="card-surface hidden overflow-hidden lg:block">
            <div className="aspect-square w-full bg-stone-100">
              {formData.image ? (
                <img
                  className="h-full w-full object-cover"
                  src={formData.image}
                  alt={formData.name || 'Product preview'}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-stone-400">
                  No image
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Preview</p>
              <p className="mt-1 line-clamp-1 text-sm font-semibold text-stone-900">
                {formData.name || 'Product name'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditProducts;
