import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { removeFromCart, updateQuantity } from '@/store/features/cartSlice';
import AppLayout from '@/Components/LandingPage/Layout/AppLayout';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

const CartPage = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const dispatch = useDispatch<AppDispatch>();

    const sendToWhatsApp = () => {
        const message = cartItems.map((item: CartItem) =>
            `${item.name} - ${item.quantity} x ${item.price} SAR`
        ).join('%0A');

        const phone = '+970592867916';
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    };

    return (
        <AppLayout>
            <div className="container mx-auto p-4">
                <h1 className="text-2xl font-bold mb-4">سلة التسوق</h1>
                {cartItems.map((item: CartItem) => (
                    <div key={item.id} className="flex items-center justify-between p-2 border-b">
                        <div>
                            <h3>{item.name}</h3>
                            <input
                                title="الكمية"
                                type="number"
                                value={item.quantity}
                                onChange={(e) => dispatch(updateQuantity({
                                    id: item.id,
                                    quantity: parseInt(e.target.value) || 1
                                }))}
                                className="w-16 border rounded p-1"
                            />
                        </div>
                        <button
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-red-500"
                        >
                            حذف
                        </button>
                    </div>
                ))}
                <button
                    onClick={sendToWhatsApp}
                    className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
                >
                    إرسال الطلب عبر الواتساب
                </button>
            </div>
        </AppLayout>
    );
};

export default CartPage;