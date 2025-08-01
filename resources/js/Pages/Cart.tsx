import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { HiX, HiArrowLeft } from 'react-icons/hi';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { removeFromCart, updateQuantity, clearCart } from '../store/features/cartSlice';

const Cart: React.FC = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const dispatch = useDispatch();

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 15 : 0;
    const total = subtotal + shipping;

    const sendToWhatsApp = () => {
        const phone = '966501234567';
        const message = `السلام عليكم، أريد طلب المنتجات التالية:%0A%0A
      ${cartItems.map(item =>
            `- ${item.name} (${item.quantity}) = ${item.price * item.quantity} ر.س`
        ).join('%0A')}%0A%0A
      المجموع: ${total} ر.س%0A%0A
      شكراً`;

        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
        dispatch(clearCart());
    };

    return (
        <>
            <Head title="سلة التسوق" />

            <div className="py-8">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-8">سلة التسوق</h1>

                    {cartItems.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 mx-auto" />
                            <h3 className="text-xl font-semibold mt-6">سلة التسوق فارغة</h3>
                            <p className="text-gray-600 mt-2 mb-8">أضف بعض المنتجات إلى سلة التسوق</p>
                            <Link
                                href="/products"
                                className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg inline-flex items-center"
                            >
                                تصفح المنتجات
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-2/3">
                                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <table className="min-w-full">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="py-3 px-4 text-right">المنتج</th>
                                                <th className="py-3 px-4">السعر</th>
                                                <th className="py-3 px-4">الكمية</th>
                                                <th className="py-3 px-4">المجموع</th>
                                                <th className="py-3 px-4"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {cartItems.map(item => (
                                                <tr key={item.id} className="border-t">
                                                    <td className="py-4 px-4">
                                                        <div className="flex items-center">
                                                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                                                            <div className="mr-4">
                                                                <h3 className="font-medium">{item.name}</h3>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">{item.price} ر.س</td>
                                                    <td className="py-4 px-4">
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            value={item.quantity}
                                                            onChange={(e) => dispatch(updateQuantity({
                                                                id: item.id,
                                                                quantity: parseInt(e.target.value) || 1
                                                            }))}
                                                            className="w-16 border rounded p-1 text-center"
                                                        />
                                                    </td>
                                                    <td className="py-4 px-4 text-center">{(item.price * item.quantity).toFixed(2)} ر.س</td>
                                                    <td className="py-4 px-4 text-center">
                                                        <button
                                                            onClick={() => dispatch(removeFromCart(item.id))}
                                                            className="text-red-500 hover:text-red-700"
                                                        >
                                                            <HiX className="h-5 w-5" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="flex justify-between mt-6">
                                    <Link
                                        href="/products"
                                        className="flex items-center text-indigo-600 hover:text-indigo-800"
                                    >
                                        <HiArrowLeft className="ml-2" />
                                        مواصلة التسوق
                                    </Link>
                                    <button
                                        onClick={() => dispatch(clearCart())}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        إفراغ السلة
                                    </button>
                                </div>
                            </div>

                            <div className="md:w-1/3">
                                <div className="bg-white rounded-lg shadow-md p-6">
                                    <h3 className="text-xl font-bold mb-6">ملخص الطلب</h3>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between">
                                            <span>المجموع الفرعي</span>
                                            <span>{subtotal.toFixed(2)} ر.س</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>تكلفة الشحن</span>
                                            <span>{shipping.toFixed(2)} ر.س</span>
                                        </div>
                                        <div className="flex justify-between border-t pt-4 font-bold text-lg">
                                            <span>المجموع الكلي</span>
                                            <span>{total.toFixed(2)} ر.س</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={sendToWhatsApp}
                                        className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg flex items-center justify-center"
                                    >
                                        إرسال الطلب عبر الواتساب
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;