import "./Product.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../../features/productSlice";
import { fetchProducts } from "../../features/productsSlice";
import { fetchCategories } from "../../features/categorySlice";

export default function Product() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.product);
  const { categories, loading: categoriesLoading } = useSelector((state) => state.categories);

  const [form, setForm] = useState({
    name: "", capacity: "", pricePerDay: "", status: "", categoryId: ""
  });
  const [images, setImages] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const changeField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    images.forEach((image) => body.append("images", image));

    const result = await dispatch(createProduct(body));
    if (createProduct.fulfilled.match(result)) {
      await dispatch(fetchProducts());
      navigate("/products");
    }
  };

  return (
    <form className="form product-form" onSubmit={handleSubmit}>
      <h1>Добавление лодки</h1>
      {Object.entries({
        name: "Название", capacity: "Вместимость", pricePerDay: "Цена за день", status: "Статус"
      }).map(([name, label]) => (
        <label key={name}>
          {label}
          <input
            name={name}
            value={form[name]}
            onChange={changeField}
            placeholder={label}
            required
            type={name === "capacity" || name === "pricePerDay" ? "number" : "text"}
            min={name === "capacity" ? "1" : name === "pricePerDay" ? "0" : undefined}
          />
        </label>
      ))}
      <label>
        Категория
        <div className="custom-select">
          <button type="button" className="custom-select-button" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
            {categories.find((category) => category._id === form.categoryId)?.name || "Выберите категорию"}
          </button>
          {isCategoryOpen && (
            <div className="custom-select-options">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category._id}
                  className="custom-select-option"
                  onClick={() => {
                    setForm((previous) => ({ ...previous, categoryId: category._id }));
                    setIsCategoryOpen(false);
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </label>
      <label>
        Фотографии лодки
        <input type="file" accept="image/*" multiple onChange={(event) => setImages(Array.from(event.target.files))} />
      </label>
      {categoriesLoading && <p>Загрузка категорий...</p>}
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={loading || categoriesLoading || categories.length === 0}>
        {loading ? "Добавление..." : "Добавить лодку"}
      </button>
    </form>
  );
}
