import React, {useMemo} from 'react'

function Ex1() {
    const cartItems = [
        {
            id: 1,
            name: "Sản phẩm A",
            price: 5000,
            quantity: 2
        },
        {
            id: 2,
            name: "Sản phẩm B",
            price: 8000,
            quantity: 3
        }
    ]
    const cartTotals = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cartItems]);

    return (
        <>
            <ul>
                {cartItems.map((item) => (
                    <li key={item.id}>
                        {item.name} - quantity: {item.quantity} - {item.price}
                    </li>
                ))}
            </ul>
            <h2>Total: {cartTotals.toLocaleString()}đ</h2>
        </>
    );
}

export default Ex1
