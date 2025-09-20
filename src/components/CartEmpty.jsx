import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import FeaturedProducts from './FeaturedProducts';

const CartEmpty = () => {
	return (
		<>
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
			<div className=' md:mx-auto grid py-4 place-items-center   gap-4'>
				<SectionTitle text='your cart is empty' />
				<Link to='/products'>
					<button className='btn btn-accent'>Go to Products</button>
				</Link>
			</div>
			<FeaturedProducts />
		</>
	);
};
export default CartEmpty;
