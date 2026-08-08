import {useEffect,useMemo,useState} from "react";

const API="http://localhost:5000/api";

export default function App(){
  const [products,setProducts]=useState([]);
  const [cart,setCart]=useState([]);
  const [search,setSearch]=useState("");
  const [category,setCategory]=useState("All");
  const [selected,setSelected]=useState(null);
  const [showCart,setShowCart]=useState(false);
  const [error,setError]=useState("");
  const [ordered,setOrdered]=useState(false);

  useEffect(()=>{
    fetch(`${API}/products`)
      .then(r=>{if(!r.ok)throw Error();return r.json()})
      .then(setProducts)
      .catch(()=>setError("Backend not connected. Start PostgreSQL and Express."));
  },[]);

  const categories=["All",...new Set(products.map(p=>p.category))];

  const filtered=useMemo(()=>products.filter(p=>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category==="All"||p.category===category)
  ),[products,search,category]);

  function add(p){
    setCart(c=>{
      const x=c.find(i=>i.id===p.id);
      return x?c.map(i=>i.id===p.id?{...i,quantity:i.quantity+1}:i):[...c,{...p,quantity:1}];
    });
  }
  function qty(id,n){setCart(c=>c.map(i=>i.id===id?{...i,quantity:i.quantity+n}:i).filter(i=>i.quantity>0));}
  function remove(id){setCart(c=>c.filter(i=>i.id!==id));}
  const count=cart.reduce((s,i)=>s+i.quantity,0);
  const total=cart.reduce((s,i)=>s+Number(i.price)*i.quantity,0);

  return <div>
    <header className="nav"><b>ShopEasy</b><button onClick={()=>setShowCart(true)}>🛒 Cart ({count})</button></header>
    <section className="hero"><small>WELCOME TO SHOPEASY</small><h1>Everything you need, in one place.</h1><p>React + Express.js + PostgreSQL</p></section>
    <main>
      {error&&<div className="error">{error}</div>}
      {ordered&&<div className="success">Order placed successfully!</div>}
      <div className="controls">
        <input placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
      </div>
      <h2>Products</h2>
      <div className="grid">{filtered.map(p=><div className="card" key={p.id}>
        <img src={p.image} alt={p.name}/><div className="body"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p>
        <div className="bottom"><strong>₹{p.price}</strong><button onClick={()=>add(p)}>Add to Cart</button></div>
        <button className="details" onClick={()=>setSelected(p)}>View Details</button></div>
      </div>)}</div>
      {!error&&!products.length&&<p className="empty">Loading products...</p>}
    </main>

    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={()=>setSelected(null)}>×</button><img src={selected.image} alt={selected.name}/>
      <small>{selected.category}</small><h2>{selected.name}</h2><p>{selected.description}</p><h3>₹{selected.price}</h3>
      <button onClick={()=>add(selected)}>Add to Cart</button>
    </div></div>}

    {showCart&&<div className="overlay" onClick={()=>setShowCart(false)}><div className="cart" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={()=>setShowCart(false)}>×</button><h2>Your Cart</h2>
      {!cart.length?<p className="empty">Your cart is empty.</p>:<>
        {cart.map(i=><div className="item" key={i.id}><img src={i.image} alt={i.name}/><div><b>{i.name}</b><p>₹{i.price}</p>
          <div className="qty"><button onClick={()=>qty(i.id,-1)}>−</button><span>{i.quantity}</span><button onClick={()=>qty(i.id,1)}>+</button></div>
          <button className="remove" onClick={()=>remove(i.id)}>Remove</button></div></div>)}
        <h3>Total: ₹{total}</h3><button onClick={()=>{setCart([]);setShowCart(false);setOrdered(true)}}>Place Order</button>
      </>}
    </div></div>}
    <footer>ShopEasy © 2026 | React + Express + PostgreSQL</footer>
  </div>
}