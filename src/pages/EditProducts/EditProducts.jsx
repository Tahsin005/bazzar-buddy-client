import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const EditProducts = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: '',
    price: '',
    categories: '',
  });
  const navigate = useNavigate();
  const { product } = location.state || {};
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        image: product.image,
        description: product.description,
        price: product.price,
        categories: product.categories[0]?.id || '',
      });

      setIsCategoriesLoading(true);
      const fetchCategories = async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/product/category/`);
          if (!response.ok) {
            throw new Error('Failed to fetch categories');
          }
          const data = await response.json();
          setCategories(data);
          setIsCategoriesLoading(false);
        } catch (error) {
          console.error('Error fetching categories:', error);
          setIsCategoriesLoading(false);
        }
      };

      fetchCategories();
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = product.id;
    const token = localStorage.getItem("bazzar_buddy_token");
    if (!token) {
      navigate("/login");
    }
    const updateDproduct = {
      id: id,
      name: formData.name,
      categories: [parseInt(formData.categories)],
      image: formData.image,
      description: formData.description,
      price: parseInt(formData.price),
      added_by: product.added_by,
      bought_by: product.bought_by,
    };

    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/product/list/${id}/`,
        {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(updateDproduct),
        }
      );
      if (response.status === 200) {
        toast.success("Product details updated successfully");
        setIsLoading(false);
        setTimeout(() => {
          navigate("/products");
        }, 3000);
      } else {
        setIsLoading(false);
        console.log(
          "Product details update failed status code:",
          response.status
        );
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  const deleteProduct = async () => {
    const product_id = product.id;
    const url = `${API_BASE_URL}/product/list/${product_id}/`;

    try {
      const response = await fetch(url, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("Product deleted successfully");
        setTimeout(() => {
          navigate("/products");
        }, 3000);
      } else {
        console.error("Error deleting product:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <section className="container-page animate-page-in py-10 sm:py-14">
      <ToastContainer />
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

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={deleteProduct}
                  className="btn-danger"
                >
                  Delete product
                </button>
                <button type="submit" className="btn-primary sm:px-6" disabled={isLoading}>
                  {isLoading ? <Loader className="h-5 w-5 border-white/30 border-t-white" /> : "Save changes"}
                </button>
              </div>
            </form>
          </div>

          <div className="card-surface hidden overflow-hidden lg:block">
            <div className="aspect-square w-full bg-stone-100">
              {product?.image ? (
                <img
                  className="h-full w-full object-cover"
                  src={product.image}
                  alt={product?.name || 'Product preview'}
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
                {product?.name || 'Product name'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditProducts;
