import { useSelector } from 'react-redux'

export const SellersList = () => {
    const sellers = useSelector((state) => state.sellers)

    const dispSellers = sellers.map((seller) => (
        <div key={seller.id} className="product-excerpt">
            <h3>{seller.name}</h3>
        </div>
    ))

    return (
        <div>
            <h2>Sellers</h2>
            {dispSellers}
        </div>
    )
}
