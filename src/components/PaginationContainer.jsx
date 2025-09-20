import { IoIosArrowForward, IoIosArrowBack } from 'react-icons/io';
import { useLoaderData, useLocation, useNavigate } from 'react-router-dom';

const PaginationContainer = () => {
	const { meta } = useLoaderData();
	const { pageCount, page } = meta.pagination;

	let pages = Array.from({ length: pageCount }, (_, index) => {
		return index + 1;
	});
	const { search, pathname } = useLocation();
	const navigate = useNavigate();

	const handlePageChange = (pageNumber) => {
		const searchParams = new URLSearchParams(search);
		searchParams.set('page', pageNumber);
		const urlPath = `${pathname}?${searchParams.toString()}`;
		navigate(urlPath);
	};
	if (pageCount < 2) return null;

	return (
		<>
			<div className='join bg-base-200'>
				{/* This btn dont work fix it */}
				<button
					onClick={() => handlePageChange(page - 1)}
					disabled={page <= 1 ? true : false}
					className='join-item btn btn-ghost'
				>
					<IoIosArrowBack />
				</button>
				{pages.map((pageNum) => {
					return (
						<button
							onClick={() => handlePageChange(pageNum)}
							key={`paginationBtn${pageNum}`}
							className={`join-item btn btn-ghost ${
								pageNum === page ? 'bg-base-300 border-base-300' : ''
							}`}
						>
							{pageNum}
						</button>
					);
				})}
				{/* This btn dont work fix it */}
				<button
					onClick={() => handlePageChange(page + 1)}
					disabled={page >= pageCount ? true : false}
					className='join-item btn btn-ghost'
				>
					<IoIosArrowForward />
				</button>
			</div>
		</>
	);
};
export default PaginationContainer;
