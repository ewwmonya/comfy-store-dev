import { useSelector } from 'react-redux';
import { formatPrice } from '../utils';

import Totals from './Totals';
const CartTotals = () => {
	const totals = useSelector((state) => state.cartState);
	const { tax, shipping, orderTotal, cartTotal } = totals;
	return (
		<div className='card bg-base-200 card-xl rounded-3xl'>
			<div className='card-body'>
				<ul>
					<Totals title={'Subtotal'} value={cartTotal} />
					<Totals title={'Shipping'} value={shipping} />
					<Totals title={'Tax'} value={tax} />
					<li className=' py-8'>
						<p className='flex justify-between text-xl font-bold'>
							<span>Order Total</span>
							<span>{formatPrice(orderTotal)}</span>
						</p>
					</li>
				</ul>
			</div>
		</div>
	);
};
export default CartTotals;
