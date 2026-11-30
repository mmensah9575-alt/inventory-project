import { useState } from "react";
import { useCollection } from "../../useCollection";
import ProductForm from "../../components/productForm";
import type { Product } from "../../types";

export default function Products() {
  const { items, loading, add, update, del } = useCollection<Product>("products");
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState("");

  const close = () => { setEditing(null); setAdding(false); };
  const shown = items.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="bg-gray-100 p-4 ">
      <h2>Products</h2>
      <input
        placeholder="Search…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {adding || editing ? (
        <ProductForm
          key={editing?.id ?? "new"}
          initial={editing ?? undefined}
          onCancel={close}
          onSave={async (data) => {
            if (editing) await update({ ...editing, ...data });
            else await add(data);
            close();
          }}
        />
      ) : (
        <button
          className="bg-blue-500 ml-3 h-11 text-white py-2 px-4 rounded"
          onClick={() => setAdding(true)}
        >
          + Add product
        </button>
      )}

      {loading ? (
        <p>Loading…</p>
      ) : shown.length === 0 ? (
        <p>No products yet.</p>
      ) : (
        <div className="grid">
          {shown.map((p) => (
            <div className="card item-card" key={p.id}>
             {p.image ? (
             <img src={p.image} alt={p.title} className="thumb" />
              ) : (
             <div className="thumb empty" />
                )}
             <h3>{p.title}</h3>
             <p className="clamp">{p.description}</p>
             <div><b>Rs. {p.price}</b> · Stock: {p.stock}</div>
            <div className="row push">
                <button onClick={() => setEditing(p)}>Edit</button>
                <button onClick={() => { if (confirm(`Delete ${p.title}?`)) del(p.id); }}>Delete</button>
            </div>
         </div>
          ))}
        </div>
      )}
    </div>
  );
}