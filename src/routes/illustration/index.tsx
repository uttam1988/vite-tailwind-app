import { createFileRoute } from "@tanstack/react-router";
import { Aside } from "../../components/illustration";

export const Route = createFileRoute("/illustration/")({
	component: IllustrationPage,
});

function IllustrationPage() {
	return (
		<div className='mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8'>
			{/* Page title */}
			<h1 className='text-2xl font-bold text-primary-dark sm:text-3xl'>
				Annuity toolbox
			</h1>

			{/* Tool selector tabs */}
			<div className='mt-4'>
				<p className='text-sm font-medium text-tertiary-500'>Select tool</p>
				<div className='mt-2 inline-flex rounded-md border border-tertiary-200 bg-white'>
					<button className='flex items-center gap-2 rounded-l-md px-6 py-2.5 text-sm font-medium text-tertiary-500 transition-colors hover:bg-tertiary-50'>
						<svg
							className='h-4 w-4'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z'
							/>
						</svg>
						Calculator
					</button>
					<button className='flex items-center gap-2 rounded-r-md border-l border-tertiary-200 bg-white px-6 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-secondary-light'>
						<svg
							className='h-4 w-4'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
							/>
						</svg>
						Illustration
					</button>
				</div>
			</div>

			{/* Product selector */}
			<div className='mt-6'>
				<p className='text-sm font-medium text-tertiary-500'>
					Select product (8 available)
				</p>
				<div className='mt-2 flex flex-wrap items-center gap-3'>
					<div className='flex min-w-0 max-w-md flex-1 items-center rounded-md border border-primary px-4 py-2.5'>
						<div className='min-w-0 flex-1'>
							<span className='block text-xs text-primary'>Product</span>
							<span className='block truncate text-sm font-medium text-primary-dark'>
								Surepath Income
							</span>
						</div>
						<svg
							className='ml-2 h-4 w-4 shrink-0 text-tertiary-400'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M19 9l-7 7-7-7'
							/>
						</svg>
					</div>
					<button className='rounded-full border border-primary px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-secondary-light'>
						Clear selection
					</button>
				</div>
			</div>

			{/* Aside + Content area */}
			<div className='mt-8 flex flex-col lg:flex-row'>
				<div className='shrink-0 pr-6 pb-4 lg:w-64'>
					<Aside />
				</div>

				{/* Content area — light blue background */}
				<div className='flex-1 rounded-lg bg-secondary-light p-6 shadow-[inset_4px_4px_8px_0_rgba(0,0,0,0.06),inset_0_-2px_6px_0_rgba(0,0,0,0.03)] lg:ml-2'>
					{/* Required field note */}
					<p className='mb-4 text-right text-sm text-red-500'>
						* Indicates a required field
					</p>

					<div className='rounded-lg bg-white p-6 shadow-sm'>
						<h3 className='text-lg font-semibold text-primary-dark'>
							1. Choose a client
						</h3>
						<p className='mt-2 text-sm text-tertiary-500'>
							Find an existing client, or create a new one from scratch.
						</p>

						{/* Search bar */}
						<div className='mt-4 flex max-w-md items-center rounded-md border border-tertiary-200 px-3 py-2.5'>
							<input
								type='text'
								placeholder='Search for a client by name'
								className='flex-1 bg-transparent text-sm text-tertiary-600 outline-none placeholder:text-tertiary-300'
							/>
							<svg
								className='h-4 w-4 text-tertiary-400'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
								strokeWidth={2}>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
								/>
							</svg>
						</div>

						{/* Client info placeholder */}
						<div className='mt-6 rounded-md bg-tertiary-50 p-8 text-center text-sm text-tertiary-400'>
							Client information form will go here
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
