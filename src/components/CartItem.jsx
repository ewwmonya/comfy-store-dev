import { formatPrice, generateAmountOptions } from '../utils';
import { removeItem, editItem } from '../features/cart/cartSlice';
import { useDispatch } from 'react-redux';

const CartItem = ({ cartItem: item }) => {
	const dispatch = useDispatch();

	const handleRemoveItem = () => {
		const { cartID } = item;
		dispatch(removeItem({ cartID }));
	};
	const handleChangetem = (e) => {
		const { cartID } = item;
		dispatch(editItem({ cartID, amount: parseInt(e.target.value) }));
	};

	return (
		<li key={item.cartID} className='list-row  '>
			<div>
				<img className='size-30 sm:size-48 rounded-box ' src={item.image} />
			</div>
			<div className=' flex flex-col gap-y-1.5'>
				<p className='font-bold capitalize'>{item.title}</p>
				<p className='text-sm font-light capitalize tracking-wide'>
					{item.company}
				</p>
				<p className='flex items-center text-sm font-light capitalize tracking-wide'>
					<span>color:</span>
					<span
						className={` ml-2 badge badge-sm rounded-full`}
						style={{ backgroundColor: item.productColor }}
					></span>
				</p>
			</div>
			<div className=' ml-8 flex flex-col lg:flex-row  gap-x-12'>
				<div className=' ml-8 flex flex-col gap-y-1.5'>
					<p>Amount</p>
					<select
						value={item.amount}
						onChange={handleChangetem}
						className='select select-md'
					>
						{generateAmountOptions(12)}
					</select>
					<button
						onClick={handleRemoveItem}
						className='btn-link text-orange-500 uppercase'
					>
						remove
					</button>
				</div>
				<div className='ml-8 flex flex-col gap-y-1.5'>
					<p className='text-lg tracking-wide'>{formatPrice(item.price)}</p>
				</div>
			</div>
		</li>
	);
};
export default CartItem;
