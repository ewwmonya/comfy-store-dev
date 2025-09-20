import { useLoaderData } from 'react-router-dom';
import { formatPrice, customFetch, generateAmountOptions } from '../utils';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';

// eslint-disable-next-line react-refresh/only-export-components
export const loader = async ({ params }) => {
	const resp = await customFetch(`/products/${params.id}`);
	const productData = resp.data.data;
	return { productData };
};

const SingleProduct = () => {
	const [productColor, setProductColor] = useState('');
	const [amount, setAmount] = useState(1);
	const { productData } = useLoaderData();
	const { image, title, price, description, colors, company } =
		productData.attributes;

	const selectionChange = (e) => {
		setAmount(Number(e.target.value));
	};

	const dispatch = useDispatch();

	const cartProduct = {
		cartID: productData.id + productColor,
		productId: productData.id,
		image,
		title,
		price: Number(price),
		company,
		productColor,
		amount: Number(amount),
	};
	// useEffect(() => {}, []);

	const addToCart = () => {
		dispatch(addItem({ product: cartProduct }));
	};

	const dollarsAmount = formatPrice(price);
	return (
		<section>
			<div className='breadcrumbs text-md capitalize'>
				<ul>
					<li>
						<Link to='/'>Home</Link>
					</li>
					<li>
						<Link to='/products'>Products</Link>
					</li>
					<li>{title}</li>
					<li>id: {productData.id}</li>
				</ul>
			</div>
			<div className='mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-16 place-items-center'>
				<img
					src={image}
					alt={title}
					className='w-full lg:h-full h-96 object-cover rounded-lg '
				/>
				<div className=''>
					<h1 className='capitalize text-3xl font-bold'>{title}</h1>
					<h2 className='text-xl text-neutral-content font-bold mt-2'>
						{company}
					</h2>
					<p className='mt-3 text-3xl text-warning font-bold'>
						{dollarsAmount}
					</p>
					<p className='mt-6 leading-8'>{description}</p>
					<div className='mt-6'>
						{/* color */}
						<h4 className='text-md font-medium tracking-wider capitalize'>
							colors
						</h4>

						<div className='mt-2'>
							{colors.map((color) => {
								return (
									<button
										key={color}
										type='button'
										className={`badge  w-6 h-6 mr-2 ${
											color === productColor && 'border-2 border-secondary'
										}`}
										style={{ backgroundColor: color }}
										onClick={() => setProductColor(color)}
									></button>
								);
							})}
						</div>
					</div>
					<div className='form-control w-full max-w-xs mt-4'>
						<label className='label'>
							<h4 className='text-md font-medium tracking-wider capitalize'>
								amount
							</h4>
						</label>
						<select
							value={amount}
							onChange={selectionChange}
							className='select select-md'
						>
							{generateAmountOptions(12)}
						</select>
					</div>
					<div className='mt-10'>
						<button
							disabled={productColor == ''}
							className='btn btn-outline hover:btn-info'
							onClick={addToCart}
						>
							add to cart
						</button>
					</div>
				</div>
			</div>
			<div className='mt-12 flex-col gap-4'>
				<div tabIndex={0} className='collapse'>
					<div className='collapse-title font-semibold'>More Information</div>
					<div className='collapse-content text-sm'>
						Click the "Sign Up" button in the top right corner and follow the
						registration process.
					</div>
				</div>
				<div tabIndex={0} className='collapse'>
					<div className='collapse-title font-semibold'>Reviews</div>
					<div className='collapse-content text-sm'>
						Click the "Sign Up" button in the top right corner and follow the
						registration process.
					</div>
				</div>
				<div tabIndex={0} className='collapse'>
					<div className='collapse-title font-semibold'>Instructions</div>
					<div className='collapse-content text-sm'>
						Click the "Sign Up" button in the top right corner and follow the
						registration process.
					</div>
				</div>
				<div tabIndex={0} className='collapse'>
					<div className='collapse-title font-semibold'>You May Also Like</div>
					<div className='collapse-content text-sm'>
						Click the "Sign Up" button in the top right corner and follow the
						registration process.
					</div>
				</div>
			</div>
		</section>
	);
};
export default SingleProduct;
