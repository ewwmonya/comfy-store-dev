import { Link } from 'react-router-dom';
import {
	CartItemsList,
	SectionTitle,
	CartTotals,
	FeaturedProducts,
	CartEmpty,
} from '../components';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../features/cart/cartSlice';

const Cart = () => {
	// TEMP
	const user = null;
	const dispatch = useDispatch();
	const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);

	return (
		<main className=''>
			{numItemsInCart < 1 ? (
				<CartEmpty />
			) : (
				<section>
					<SectionTitle text='Cart' />
					<div className='breadcrumbs text-md capitalize'>
						<ul>
							<li>
								<Link to='/'>Home</Link>
							</li>
							<li>
								<Link to='/products'>Products</Link>
							</li>
							<li>
								<p>Cart</p>
							</li>
						</ul>
					</div>
					<div className='mt-8 grid gap-8 lg:grid-cols-12'>
						{/* left side */}
						<div className='lg:col-span-8'>
							<CartItemsList />
							<button
								className='mt-8 btn btn-error'
								onClick={() => {
									dispatch(clearCart());
								}}
							>
								CLEAR CART{' '}
							</button>
						</div>
						{/* right side */}
						<div className='lg:col-span-4'>
							<CartTotals />
							{user ? (
								<Link
									to='/checkout'
									className='btn btn-block btn-primary mt-8 capitalize'
								>
									Procced to Checkout
								</Link>
							) : (
								<>
									{' '}
									<Link
										to='/login'
										className='btn btn-block btn-primary mt-8 capitalize'
									>
										login
									</Link>
									<Link
										to='/Register'
										className='btn btn-block btn-secondary mt-8 capitalize'
									>
										Register
									</Link>
								</>
							)}
						</div>
					</div>
				</section>
			)}
		</main>
	);
};
export default Cart;
