import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './app/root'
import { ProductsList } from './parts/products/ProductsList'
import { ProductPage } from './parts/products/ProductPage'
import { EditProductForm } from './parts/products/EditProductForm'
import { SellersList } from './parts/sellers/SellersList'

const router = createBrowserRouter([{
    path: '/', element: <Root />, children: [
        {
            path: '/products',
            element: <ProductsList />
        },
        {
            path: '/products/:productId',
            element: <ProductPage />
        },
        {
            path: '/editProduct/:productId',
            element: <EditProductForm />,
        },
        {
            path: '/sellers',
            element: <SellersList />,
        },
    ]
}])

function App() {
    return <RouterProvider router={router} />
}

export default App