import "./Products.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, fetchProducts } from "../../features/productsSlice";
import { fetchCategories } from "../../features/categorySlice";

function Products() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const { categories } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const removeProduct = async (id) => {
    if (!window.confirm("Удалить эту лодку?")) return;
    const result = await dispatch(deleteProduct(id));
    if (deleteProduct.rejected.match(result)) window.alert(result.payload || "Не удалось удалить лодку");
  };

  if (loading) return <p className="empty-state">Загрузка лодок...</p>;
  if (error) return <p className="empty-state">Ошибка: {error}</p>;

  return (
    <section className="products-page">
      <div className="products-heading">
        <h1>Все лодки</h1>
        <span>{products.length} шт.</span>
      </div>
      {products.length === 0 ? (
        <p className="empty-state">Пока лодок нет</p>
      ) : (
        <div className="products-grid">
          {products.map((item) => (
            <div className="product-card" key={item._id}>
              {item.images?.[0] && (
                <img
                  className="product-card-image"
                  src={`http://localhost:7000/${item.images[0].replace("./uploads/", "uploads/").replace(/\\/g, "/")}`}
                  alt={item.name || "Лодка"}
                />
              )}
              <div className="product-card-info">
                <h3>{item.name}</h3>
                <p>{categories.find((category) => category._id === item.categoryId)?.name || ""}</p>
                <p className="product-price">{item.pricePerDay} ₽ / день</p>
                <p>Вместимость: {item.capacity}</p>
                <p>Статус: {item.status}</p>
                <button onClick={() => removeProduct(item._id)}>Удалить</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;
