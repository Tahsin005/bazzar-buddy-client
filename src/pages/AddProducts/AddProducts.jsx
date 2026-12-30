import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { apiFetch } from '../../utils/api';
import { loadCategories } from '../../utils/categories';
import { isValidPriceInput, normalizePriceInput } from '../../utils/price';
import Loader from '../../components/Loader/Loader';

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
  };

  const toggleCategory = (categoryId) => {
    setSelectedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isProductAdding) return;

    if (!isValidPriceInput(formData.price)) {
      toast.error('Enter a price of at least $0.01 with up to two decimal places.');
      return;
    }
    if (selectedCategories.length === 0) {
      toast.error('Select at least one category.');
      return;
    }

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
      navigate('/products');
    } catch (error) {
      toast.error(error.message || 'Failed to list the product. Please try again.');
      setIsProductAdding(false);
    }
  };

  return (
    <section className="container-page animate-page-in py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-8">
          <h1 className="page-title">List a product</h1>
          <p className="mt-2 text-sm text-stone-500">
            Add a clear photo, description, and price so buyers know what they&apos;re getting.
          </p>
        </div>

        <div className="card-surface p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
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
                {isCategoriesLoading ? (
                  <div className="flex h-10 items-center">
                    <Loader className="h-5 w-5" />
                  </div>
                ) : categoriesError ? (
                  <p className="text-sm text-red-600">{categoriesError}</p>
                ) : (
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
                )}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="btn-primary w-full sm:w-auto sm:px-6"
                disabled={isProductAdding || isCategoriesLoading}
              >
                {isProductAdding ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : 'List product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddProducts;
