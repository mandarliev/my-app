import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/products')({
  component: RouteComponent,
})

const productList = [
  { "id": '1', "name": 'Football' },
  { "id": '2', "name": 'Hat' },
  { "id": '3', "name": 'Cool Shoes' },
]

function RouteComponent() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Products</h2>
      <ul>
        {productList.map((product) => (
          <li key={product.id}>
            <Link to={`/product/$id`} params={{ id: product.id }}>
              {product.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

}
