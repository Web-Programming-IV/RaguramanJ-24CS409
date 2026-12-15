import { useMemo, useState } from 'react';
import { Clock, Plus, Store } from 'lucide-react';

export default function MenuView({ menuItems, onAddDish, onToggleDish }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Bowls');
  const [kitchen, setKitchen] = useState('');
  const [price, setPrice] = useState('');
  const [prepMinutes, setPrepMinutes] = useState(15);

  const categories = useMemo(
    () => ['All', ...new Set(menuItems.map((item) => item.category))],
    [menuItems]
  );

  const visibleItems = useMemo(
    () =>
      categoryFilter === 'All'
        ? menuItems
        : menuItems.filter((item) => item.category === categoryFilter),
    [menuItems, categoryFilter]
  );

  function handleAddSubmit(e) {
    e.preventDefault();
    onAddDish({
      name: name.trim(),
      category: category.trim(),
      kitchen: kitchen.trim(),
      price: Number(price),
      prepMinutes: Number(prepMinutes) || 15,
    });
    setName('');
    setKitchen('');
    setPrice('');
    setPrepMinutes(15);
    setShowModal(false);
  }

  return (
    <div>
      <div className="qb-card" style={{ marginBottom: 20 }}>
        <div className="qb-section-head" style={{ marginBottom: 0 }}>
          <div>
            <h3>QuickBite Partner Food Menu</h3>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#777777' }}>
              Filter dishes by category, add menu items, and toggle kitchen availability.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <select
              className="qb-select-inline"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter menu by category"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="qb-btn qb-btn-primary"
              onClick={() => setShowModal(true)}
            >
              <Plus size={16} />
              Add Dish
            </button>
          </div>
        </div>
      </div>

      <div className="qb-menu-grid">
        {visibleItems.map((item) => (
          <div key={item.id} className="qb-menu-card">
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <span className="qb-badge qb-badge-orange">{item.category}</span>
                <span
                  className={`qb-badge ${item.available ? 'qb-badge-success' : 'qb-badge-error'}`}
                >
                  {item.available ? 'Available' : 'Paused'}
                </span>
              </div>

              <h4 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700, color: '#080808' }}>
                {item.name}
              </h4>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#777777' }}>
                <Store size={14} />
                <span>{item.kitchen}</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: 12,
                borderTop: '1px solid #EFE5DC',
              }}
            >
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#080808' }}>
                  ${Number(item.price).toFixed(2)}
                </div>
                <div style={{ fontSize: 12, color: '#777777', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={12} />
                  {item.prepMinutes} mins
                </div>
              </div>

              <button
                type="button"
                className={`qb-btn ${item.available ? 'qb-btn-outline' : 'qb-btn-dark'}`}
                style={{ padding: '8px 12px', fontSize: 12 }}
                onClick={() => onToggleDish(item.id)}
              >
                {item.available ? 'Pause Dish' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="qb-modal-backdrop" role="dialog" aria-modal="true">
          <div className="qb-modal">
            <div className="qb-section-head">
              <h3>Add Menu Dish</h3>
            </div>

            <form onSubmit={handleAddSubmit}>
              <div className="qb-form-group">
                <label htmlFor="exp3-dish-name">Dish Name</label>
                <input
                  id="exp3-dish-name"
                  type="text"
                  className="qb-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Spicy Mango Chicken Tacos"
                  required
                />
              </div>

              <div className="qb-form-group">
                <label htmlFor="exp3-dish-kitchen">Partner Kitchen</label>
                <input
                  id="exp3-dish-kitchen"
                  type="text"
                  className="qb-input"
                  value={kitchen}
                  onChange={(e) => setKitchen(e.target.value)}
                  placeholder="e.g. Baja Street Kitchen"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="qb-form-group">
                  <label htmlFor="exp3-dish-cat">Category</label>
                  <input
                    id="exp3-dish-cat"
                    type="text"
                    className="qb-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  />
                </div>

                <div className="qb-form-group">
                  <label htmlFor="exp3-dish-price">Price ($)</label>
                  <input
                    id="exp3-dish-price"
                    type="number"
                    step="0.01"
                    min="1"
                    className="qb-input"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="14.99"
                    required
                  />
                </div>
              </div>

              <div className="qb-form-group">
                <label htmlFor="exp3-dish-prep">Prep Time (minutes)</label>
                <input
                  id="exp3-dish-prep"
                  type="number"
                  min={5}
                  max={90}
                  className="qb-input"
                  value={prepMinutes}
                  onChange={(e) => setPrepMinutes(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 18 }}>
                <button
                  type="button"
                  className="qb-btn qb-btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="qb-btn qb-btn-primary">
                  Save Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
