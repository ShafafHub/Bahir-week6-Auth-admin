import { useState, useEffect, useMemo } from "react";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import "./App.css";

function App() {
  const { user, loading, logout } = useAuth();
  const [lang, setLang] = useState(
    () => localStorage.getItem("app_lang") || "en",
  );
  const [products, setProducts] = useState([
    {
      id: 1,
      name: { fa: "لپ‌تاپ", en: "Laptop" },
      category: { fa: "دیجیتال", en: "Digital" },
      price: "2500",
    },
    {
      id: 2,
      name: { fa: "موبایل", en: "Mobile" },
      category: { fa: "دیجیتال", en: "Digital" },
      price: "1400",
    },
  ]);

  // وضعیت‌های فرم و ویرایش
  const [nameInput, setNameInput] = useState("");
  const [priceInput, setPriceInput] = useState("");
  const [catInput, setCatInput] = useState("");
  const [editingId, setEditingId] = useState(null); // ذخیره آیدی محصول در حال ویرایش

  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [searchType, setSearchType] = useState("name");

  useEffect(() => {
    localStorage.setItem("app_lang", lang);
  }, [lang]);

  // منطق جستجو
  const filteredProducts = useMemo(() => {
    const searchLower = appliedSearch.toLowerCase();
    if (!searchLower) return products;
    return products.filter((p) => {
      if (searchType === "id") return p.id.toString().includes(searchLower);
      if (searchType === "category")
        return p.category[lang].toLowerCase().includes(searchLower);
      return p.name[lang].toLowerCase().includes(searchLower);
    });
  }, [products, appliedSearch, lang, searchType]);

  // افزودن یا بروزرسانی محصول
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // حالت ویرایش
      setProducts(
        products.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: { ...p.name, [lang]: nameInput },
                category: { ...p.category, [lang]: catInput },
                price: priceInput,
              }
            : p,
        ),
      );
      setEditingId(null);
    } else {
      // حالت افزودن
      const lastId =
        products.length > 0 ? Math.max(...products.map((p) => p.id)) : 0;
      setProducts([
        ...products,
        {
          id: lastId + 1,
          name: { fa: nameInput, en: nameInput },
          category: { fa: catInput, en: catInput },
          price: priceInput,
        },
      ]);
    }
    setNameInput("");
    setPriceInput("");
    setCatInput("");
  };

  // شروع عملیات ویرایش
  const startEdit = (product) => {
    setEditingId(product.id);
    setNameInput(product.name[lang]);
    setPriceInput(product.price);
    setCatInput(product.category[lang]);
  };

  if (loading) return <div className="loader">Loading...</div>;

  return (
    <div className={`app-wrapper ${lang === "fa" ? "rtl" : "ltr"}`}>
      {user ? (
        <div className="dashboard-container">
          <header className="navbar">
            <div className="nav-brand">Admin Dashboard</div>
            <div className="nav-controls">
              <select
                className="lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
              >
                <option value="en">🇺🇸 English</option>
                <option value="fa">🇦🇫 فارسی</option>
              </select>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </div>
          </header>

          <main className="content">
            <div className="card form-card">
              <h3>
                {editingId
                  ? lang === "fa"
                    ? "ویرایش محصول"
                    : "Edit Product"
                  : lang === "fa"
                    ? "افزودن محصول"
                    : "Add Product"}
              </h3>
              <form onSubmit={handleFormSubmit} className="horizontal-form">
                <input
                  type="text"
                  placeholder="Name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={catInput}
                  onChange={(e) => setCatInput(e.target.value)}
                  required
                />
                <button type="submit" className="confirm-btn">
                  {editingId
                    ? lang === "fa"
                      ? "بروزرسانی"
                      : "Update"
                    : lang === "fa"
                      ? "تایید"
                      : "Confirm"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => {
                      setEditingId(null);
                      setNameInput("");
                      setPriceInput("");
                      setCatInput("");
                    }}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>

            <div className="card search-box">
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="name">Name</option>
                <option value="id">ID</option>
                <option value="category">Category</option>
              </select>
              <input
                type="text"
                placeholder="Search..."
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                className="search-btn"
                onClick={() => setAppliedSearch(searchTerm)}
              >
                Search
              </button>
            </div>

            <div className="card table-card">
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.name[lang]}</td>
                      <td>
                        <span className="badge">{p.category[lang]}</span>
                      </td>
                      <td className="price-tag">${p.price}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => startEdit(p)}
                          style={{
                            backgroundColor: "#4f46e5",
                            color: "white",
                            marginRight: "5px",
                            padding: "5px 10px",
                            borderRadius: "4px",
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            setProducts(products.filter((x) => x.id !== p.id))
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </main>
        </div>
      ) : (
        <Login lang={lang} setLang={setLang} />
      )}
    </div>
  );
}

export default App;
