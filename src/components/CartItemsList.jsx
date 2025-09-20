import { useSelector } from 'react-redux';
import CartItem from './CartItem';

const CartItemsList = () => {
	const items = useSelector((state) => state.cartState.cartItems);
	return (
		<div>
			<ul className=' list bg-base-100 rounded-box shadow-md gap-x-8'>
				{items?.map((item, index) => {
					return <CartItem key={index} cartItem={item} />;
				})}
			</ul>
		</div>
	);
};
export default CartItemsList;
