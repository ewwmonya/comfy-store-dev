const Loading = () => {
	return (
		<div className='h-screen flex  justify-center items-center'>
			<span className='loading loading-dots loading-lg text-warning '></span>
			<span className='loading loading-dots loading-lg text-[#605DFF] '></span>
			<span className='loading loading-dots loading-lg text-warning'></span>
		</div>
	);
};
export default Loading;
