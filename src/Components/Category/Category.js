import "../Product/Product.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createCategory } from "../../features/categorySlice";

export default function Category() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.categories);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("Лодка");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(createCategory({ name, slug }));
    if (createCategory.fulfilled.match(result)) navigate("/products");
  };

  return (
    <form className="form product-form" onSubmit={handleSubmit}>
      <h1>Добавление категории</h1>
      <label>
        Название
        <input
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Название категории"
          required
        />
      </label>
      <label>
        Тип
        <div className="custom-select">
          <button type="button" className="custom-select-button" onClick={() => setIsOpen(!isOpen)}>
            {slug}
          </button>
          {isOpen && (
            <div className="custom-select-options">
              {["Лодка", "Катер", "Яхта"].map((item) => (
                <button
                  type="button"
                  key={item}
                  className="custom-select-option"
                  onClick={() => {
                    setSlug(item);
                    setIsOpen(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Добавление..." : "Добавить категорию"}
      </button>
    </form>
  );
}
