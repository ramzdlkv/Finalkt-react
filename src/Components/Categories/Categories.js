import "../Products/Products.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../features/categorySlice";

function Categories() {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p className="empty-state">Загрузка категорий...</p>;
  if (error) return <p className="empty-state">Ошибка: {error}</p>;

  return (
    <section className="products-page">
      <div className="products-heading">
        <h1>Все категории</h1>
        <span>{categories.length} шт.</span>
      </div>
      {categories.length === 0 ? (
        <p className="empty-state">Пока категорий нет</p>
      ) : (
        <div className="products-grid">
          {categories.map((item) => (
            <div className="product-card" key={item._id}>
              <div className="product-card-info">
                <h3>{item.name}</h3>
                <p>Тип: {item.slug}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Categories;
