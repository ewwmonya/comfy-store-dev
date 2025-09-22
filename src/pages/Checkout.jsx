import { useSelector } from 'react-redux';
import { CartTotals, CheckoutForm, SectionTitle } from '../components';
import { Link, redirect } from 'react-router-dom';
import { toast } from 'react-toastify';

export const loader = (store) => () => {
	const user = store.getState().userState.user;
	if (!user) {
		toast.warning('We Need To get you logged in');
		return redirect('/login');
	}
	console.log(user);
};

const Checkout = () => {
	const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);
	return (
		<main className=''>
			{numItemsInCart === 0 ? (
				<SectionTitle text='Please add Items to your cart' />
			) : (
				<section>
					<div className='breadcrumbs text-md capitalize'>
						<ul>
							<li>
								<Link to='/'>Home</Link>
							</li>
							<li>
								<Link to='/products'>Products</Link>
							</li>
							<li>
								<Link to='/cart'>Cart</Link>
							</li>
							<li>
								<p>Checkout</p>
							</li>
						</ul>
					</div>
					<div className='mt-8 grid gap-8 lg:grid-cols-12'>
						<div className='col-span-8'>
							<CheckoutForm />
						</div>
						<div className='lg:col-span-4 col-span-8'>
							<CartTotals />
						</div>
					</div>
				</section>
			)}
		</main>
	);
};
export default Checkout;
