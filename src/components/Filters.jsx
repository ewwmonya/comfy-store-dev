import { Form, useLoaderData, Link } from 'react-router-dom';
import FormInput from './FormInput';
import FormSelection from './FormSelection';
import FormRange from './FormRange';
import FormCheckbox from './FormCheckbox';

const Filters = () => {
	const { meta, params } = useLoaderData();
	const handleSubmit = () => {
		// e.preventDefault();
	};
	const { search, company, category, shipping, order, price } = params;
	return (
		<Form
			className='bg-base-200 rounded-md px-8 py-4 grid gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center'
			onSubmit={handleSubmit}
		>
			{/* SEARCH */}
			<FormInput
				type='search'
				label='Search Product'
				name='search'
				size='input-sm'
				defaultValue={search}
			/>
			{/* CATS */}
			<FormSelection
				label='filter by category'
				name='category'
				list={meta.categories}
				size='select-sm'
				defaultValue={category}
			/>
			{/* COMPANIES */}
			<FormSelection
				label='filter by company'
				name='company'
				list={meta.companies}
				size='select-sm'
				defaultValue={company}
			/>

			{/* ORDER */}
			<FormSelection
				label='sort by'
				name='order'
				list={['a-z', 'z-a', 'low', 'high']}
				size='select-sm'
				defaultValue={order}
			/>
			{/* PRICE FILTER */}
			<FormRange
				name='price'
				label='select price'
				size='range-sm'
				price={price}
			/>

			{/* SHIPPING */}
			<FormCheckbox
				name='shipping'
				label='free shipping'
				size='checkbox-sm'
				defaultValue={shipping}
			/>

			{/* BUTTONS */}
			<div className='w-full flex lg:flex-row flex-col gap-4 '>
				<button className='btn btn-primary btn-sm w-full' type='submit'>
					Search
				</button>
				<Link to='/products' className='btn btn-accent btn-sm w-full'>
					Reset
				</Link>
			</div>
		</Form>
	);
};
export default Filters;
