import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft } from 'react-icons/fi';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL } from '../../utils/api';
import Loader from '../../components/Loader/Loader';

const ProductDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product } = location.state || {};
  const [userBalance, setUserBalance] = useState(null);
  const [review, setReview] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [isReviewLoading, setIsReviewLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (!product) return;

    setIsReviewLoading(true);
    try {
      const user_account = localStorage.getItem('bazzar_buddy_user_account');
      fetch(`${API_BASE_URL}/user/account/${user_account}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data?.balance) {
            setUserBalance(data.balance);
          }
        });
    } catch (error) {
      console.error(error);
    }

    try {
      fetch(`${API_BASE_URL}/product/review/?product__id=${product?.id}`)
        .then((response) => response.json())
        .then((data) => {
          setReview(data);
          setIsReviewLoading(false);
        });
    } catch (error) {
      console.error(error);
    }

    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/product/category/`);
        if (!response.ok) {
          throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, [product]);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "Unknown";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addReview(e);
  };

  const handlePurchase = (e) => {
    e.preventDefault();
    buyProduct(e);
  };

  const buyProduct = (event) => {
    event.preventDefault();

    const product_id = product?.id;
    const user_id = localStorage.getItem("bazzar_buddy_user_id");
    let seller_id = null;

    if (product.bought_by) {
      toast.error('Product already bought by another user.');
      return;
    }

    if (product.price > userBalance) {
      toast.error("Insufficient balance to purchase the product.");
      setTimeout(() => {
        navigate("/dashboard/profile/deposit");
      }, 2000);
      return;
    }

    seller_id = product.added_by;

    fetch(`${API_BASE_URL}/product/buy/`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ product_id, user_id, seller_id }),
    })
      .then((response) => {
        if (response.status == 200) {
          toast.success("Product bought successfully");
          setTimeout(() => {
            navigate("/dashboard");
          }, 2000);
        } else {
          console.log("Error buying product");
        }
      })
      .catch((error) => {
        console.error("Error buying product", error);
      });
  };

  const addReview = (event) => {
    event.preventDefault();
    const token = localStorage.getItem("bazzar_buddy_token");
    if (!token) {
      navigate("/login");
      return;
    }
    const body = newReview;
    const product_id = product?.id;
    const user_id = localStorage.getItem("bazzar_buddy_user_id");

    try {
      const formData = new FormData();
      formData.append("body", body);
      formData.append("product", product_id);
      formData.append("user", user_id);

      fetch(`${API_BASE_URL}/product/review/`, {
        method: "POST",
        body: formData,
      })
        .then((response) => {
          if (response.ok) {
            setReview([...review, { body, user: user_id }]);
            setNewReview("");
            toast.success("Review submitted successfully");
          } else {
            console.log("Error while reviewing");
          }
        })
        .catch((error) => {
          console.error("Error submitting review:", error);
        });
    } catch (error) {
      console.log(error);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const isOwner = product.added_by == localStorage.getItem('bazzar_buddy_user_id');
  const isBuyer = product.bought_by && product.bought_by == localStorage.getItem("bazzar_buddy_user_id");
  const canReview = Boolean(isBuyer || isOwner);

  return (
    <div className="container-page animate-page-in pt-6 sm:pt-10">
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900"
      >
        <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to products
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>


        <div className="flex flex-col justify-center">
          <span className="badge-soft self-start bg-stone-100 text-stone-600">
            {product.categories.map((categoryId) => getCategoryName(categoryId)).join(', ')}
          </span>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-stone-900">${product.price}</p>

          <div className="my-6 h-px bg-stone-200" />

          <p className="text-base leading-relaxed text-stone-600">{product.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {isOwner && (
              <Link to="/edit-products" state={{ product }} className="btn-secondary">
                Edit product
              </Link>
            )}
            {userBalance && (
              <button onClick={handlePurchase} className="btn-primary px-6">
                {product.bought_by ? "Sold out" : "Buy now"}
              </button>
            )}
          </div>
        </div>
      </div>


      {canReview && (
        <div className="mt-16 max-w-2xl">
          <h2 className="section-title">Reviews</h2>
          <div className="mt-4">
            {isReviewLoading ? (
              <div className="flex h-24 items-center">
                <Loader className="h-6 w-6" />
              </div>
            ) : review.length > 0 ? (
              <div className="space-y-3">
                {review.map((rev, index) => (
                  <div key={index} className="card-surface p-4">
                    <p className="text-sm text-stone-800">{rev.body}</p>
                    {rev.created_on && (
                      <p className="mt-2 text-xs text-stone-500">{formatDate(rev.created_on)}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card-surface p-5">
                <label htmlFor="review" className="label-field">
                  Write a review
                </label>
                <textarea
                  id="review"
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  className="textarea-field"
                  placeholder="Share your experience with this product..."
                  rows="4"
                ></textarea>
                <button type="submit" className="btn-primary mt-4">
                  Submit review
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default ProductDetails;
