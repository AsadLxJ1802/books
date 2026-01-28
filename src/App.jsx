import { useState } from "react"

function App() {
  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    categoryId: 1,
    img: ""
  })

  const books = [
    { id: 1, name: "O‘tkan kunlar", price: 45000, categoryId: 1, img: "https://kitobxon.com/img_knigi/401.jpg" },
    { id: 2, name: "Mehrobdan chayon", price: 38000, categoryId: 1, img: "https://kitobxon.com/img_knigi/402.jpg" },
    { id: 3, name: "Harry Potter", price: 120000, categoryId: 2, img: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg" },
    { id: 4, name: "Atomic Habits", price: 98000, categoryId: 3, img: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg" },
    { id: 5, name: "Rich Dad Poor Dad", price: 89000, categoryId: 3, img: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg" }
  ]

  const [bookList, setBookList] = useState(books)

  const categories = [
    { id: 1, name: "O‘zbek adabiyoti" },
    { id: 2, name: "Fantastika" },
    { id: 3, name: "Motivatsiya" }
  ]

  function filterDrink(evt, type) {
    if (type === "search") {
      const filtered = books.filter(item =>
        item.name.toLowerCase().includes(evt.target.value.toLowerCase())
      )
      setBookList(filtered)
    } else {
      if (+evt.target.value === 0) {
        setBookList(books)
      } else {
        const filtered = books.filter(
          item => item.categoryId === +evt.target.value
        )
        setBookList(filtered)
      }
    }
  }

  function handleDelete(id) {
    setBookList(prev => prev.filter(item => item.id !== id))
  }

  function handleEdit(item) {
    setFormData({
      name: item.name,
      price: item.price,
      categoryId: item.categoryId,
      img: item.img
    })
    setEditId(item.id)
    setIsEdit(true)
    setShowModal(true)
  }

  function handleSubmit(evt) {
    evt.preventDefault()

    if (isEdit) {
      setBookList(prev =>
        prev.map(item =>
          item.id === editId ? { ...item, ...formData } : item
        )
      )
    } else {
      setBookList(prev => [...prev,{ id: Date.now(), ...formData }])
    }

    setFormData({ name: "", price: "", categoryId: 1, img: "" })
    setIsEdit(false)
    setEditId(null)
    setShowModal(false)
  }

  function handleChange(evt) {
    setFormData({ ...formData, [evt.target.name]: evt.target.value })
  }

  return (
    <div className="max-w-300 mx-auto px-4">
      <div className="p-5 ">
        <div className="flex items-center gap-5">
          <input onChange={e => filterDrink(e, "search")} className="border rounded p-1" placeholder="Search name"/>
    
          <select onChange={filterDrink} className="border rounded p-1">
            {[{ id: 0, name: "All" }, ...categories].map(item => (
              <option key={item.id} value={item.id}>{item.name}</option>))}
          </select>
            
          <button onClick={() => {setFormData({ name: "", price: "", categoryId: 1, img: "" })
              setIsEdit(false)
              setShowModal(true)
            }}
            className="bg-blue-700 text-white px-4 py-2 rounded" >Create</button>
        </div>
          
        <ul className="flex flex-wrap gap-10 mt-10">
          {bookList.map(item => (
            <li key={item.id} className="bg-slate-200 p-3 rounded w-75">
              <img src={item.img} alt={item.name} className="h-48 object-contain mx-auto" />
              <h2 className="mt-2">{item.name} - {item.price}</h2>
          
              <div className="flex gap-2 mt-2">
                <button onClick={() => handleEdit(item)} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(item.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
              </div>
            </li>
          ))}
        </ul>
        
        {showModal && (
          <div
          id="wrapper"
          onClick={e => e.target.id === "wrapper" && setShowModal(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center"
          >
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded w-100 flex flex-col gap-3">
              <input name="name" value={formData.name} onChange={handleChange} className="border p-2 rounded" placeholder="Book name" required/>
              <input name="price" value={formData.price} onChange={handleChange} className="border p-2 rounded" type="number" placeholder="Price" required/>
              <input name="img" value={formData.img} onChange={handleChange} className="border p-2 rounded" placeholder="Image URL" required/>
              <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="border p-2 rounded"  >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              
              <button className="bg-green-700 text-white p-2 rounded">{isEdit ? "Update" : "Create"}</button>
            </form>
          </div>
        )}
      </div>
</div>
  )
}

export default App
