import data from "@/data/products.json"

export function GET(request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (id) {
    const item = data.find(p => String(p.id) === String(id))
    return Response.json(item || null)
  }

  const category = searchParams.get("category")
  const max = Number(searchParams.get("max") || 9999)
  const sort = searchParams.get("sort") || "featured"
  let items = data.filter(p => (category ? p.category === category : true) && p.price <= max)

  if (sort === "price-asc") items.sort((a,b)=>a.price-b.price)
  if (sort === "price-desc") items.sort((a,b)=>b.price-a.price)

  return Response.json(items)
}
