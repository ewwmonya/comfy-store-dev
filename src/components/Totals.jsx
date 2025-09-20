import { formatPrice } from '../utils';

const Totals = ({ title, value }) => {
	return (
		<li className=' pb-2 border-base-300 border-b'>
			<p className='flex justify-between text-sm'>
				<span>{title ? title : 'Amount'}</span>
				<span className='text-lg tracking-wide'>
					{value ? formatPrice(value) : 0}
				</span>
			</p>
		</li>
	);
};
export default Totals;
