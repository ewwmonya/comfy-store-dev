/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */
import { Filters, PaginationContainer, ProductsContainer } from '../components';
import { customFetch } from '../utils';

const url = '/products';

export const loader = async ({ request }) => {
	const params = Object.fromEntries([
		...new URL(request.url).searchParams.entries(),
	]);

	const resp = await customFetch(url, { params });
	const products = resp.data.data;
	const meta = resp.data.meta;
	return { products, meta, params };
};

const Products = () => {
	return (
		<section className=''>
			<Filters />
			<ProductsContainer />
			<div className='mt-12 mx-auto flex justify-center'>
				<PaginationContainer />
			</div>
		</section>
	);
};
export default Products;
