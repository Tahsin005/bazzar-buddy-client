import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const AddProducts = () => {
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: '',
    price: '',
    categories: '',
  });
  const [categories, setCategories] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isProductAdding, setIsProductAdding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("bazzar_buddy_token");
    if (!token) {
      navigate("/login");
    }

    const loadCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/product/category/`);
        const data = await response.json();
        setCategories(data);
        setIsCategoriesLoading(false);
      } catch (err) {
        console.log(err);
        setIsCategoriesLoading(false);
      }
    };

    loadCategories();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("bazzar_buddy_token");
    if (!token) {
      navigate("/login");
    }

    const added_by = parseInt(localStorage.getItem('bazzar_buddy_user_id'));
    const newProduct = {
      name: formData.name,
      description: formData.description,
      image: formData.image,
      price: parseInt(formData.price),
      added_by: added_by,
      bought_by: null,
      categories: [parseInt(formData.categories)],
    };

    try {
      setIsProductAdding(true);
      const response = await fetch(`${API_BASE_URL}/product/list/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (response.ok) {
        toast.success("Product has been listed successfully");
        setIsProductAdding(false);
        setTimeout(() => {
          navigate("/products");
        }, 3000);
      } else {
        const errorData = await response.json();
        setIsProductAdding(false);
        toast.error(`Failed to list the product: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Error adding product:", error);
      setIsProductAdding(false);
      toast.error("Error adding product. Please try again.");
    }
  };

  return (
    <section className="container-page animate-page-in py-10 sm:py-14">
      <ToastContainer />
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
                  min="0"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label htmlFor="categories" className="label-field">
                  Category
                </label>
                <select
                  name="categories"
                  id="categories"
                  value={formData.categories}
                  onChange={handleChange}
                  className="select-field"
                  required
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {isCategoriesLoading ? (
                    <option disabled>Loading...</option>
                  ) : (
                    categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="btn-primary w-full sm:w-auto sm:px-6"
                disabled={isProductAdding}
              >
                {isProductAdding ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "List product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddProducts;
