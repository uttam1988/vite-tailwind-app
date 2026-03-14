import { useState } from "react";

const navLinks = [
	{ label: "New Business", href: "#" },
	{ label: "Existing Business", href: "#" },
	{ label: "Products & Benefits", href: "#" },
	{ label: "Task Center", href: "#" },
	{ label: "Prospect Center", href: "#" },
];

export function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	return (
		<header>
			{/* Navigation bar */}
			<nav className='border-b border-tertiary-200 bg-white'>
				<div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8'>
					{/* Logo + Links */}
					<div className='flex items-center gap-6 lg:gap-8'>
						{/* Logo */}
						<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary'>
							<svg
								className='h-5 w-5 text-primary'
								viewBox='0 0 24 24'
								fill='currentColor'>
								<path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' />
							</svg>
						</div>

						{/* Nav links — hidden on mobile, shown on lg */}
						<ul className='hidden items-center gap-5 lg:flex'>
							{navLinks.map((link) => (
								<li key={link.label}>
									<a
										href={link.href}
										className='text-sm font-medium text-tertiary-600 transition-colors hover:text-primary'>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</div>

					{/* Right side — Search, Bell, User */}
					<div className='flex items-center gap-4'>
						{/* Search */}
						<div className='hidden items-center gap-2 rounded-md border border-tertiary-200 px-3 py-1.5 sm:flex'>
							<span className='text-sm text-tertiary-400'>Search</span>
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

						{/* Search icon (mobile) */}
						<button className='text-tertiary-400 sm:hidden'>
							<svg
								className='h-5 w-5'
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
						</button>

						{/* Bell */}
						<button className='relative text-tertiary-500 hover:text-primary'>
							<svg
								className='h-5 w-5'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
								strokeWidth={2}>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
								/>
							</svg>
							<span className='absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500' />
						</button>

						{/* User avatar */}
						<button className='flex h-8 w-8 items-center justify-center rounded-full bg-tertiary-200 text-tertiary-500 hover:bg-tertiary-300'>
							<svg
								className='h-5 w-5'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
								strokeWidth={2}>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
								/>
							</svg>
						</button>

						{/* Mobile menu toggle */}
						<button
							className='text-tertiary-500 lg:hidden'
							onClick={() => setMobileMenuOpen((prev) => !prev)}
							aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
							aria-expanded={mobileMenuOpen}
						>
							{mobileMenuOpen ? (
								<svg
									className='h-6 w-6'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
									strokeWidth={2}>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M6 18L18 6M6 6l12 12'
									/>
								</svg>
							) : (
								<svg
									className='h-6 w-6'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
									strokeWidth={2}>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M4 6h16M4 12h16M4 18h16'
									/>
								</svg>
							)}
						</button>
					</div>
				</div>

				{/* Mobile menu dropdown */}
				{mobileMenuOpen && (
					<div className='border-t border-tertiary-200 bg-white px-4 pb-4 pt-2 lg:hidden'>
						<ul className='space-y-1'>
							{navLinks.map((link) => (
								<li key={link.label}>
									<a
										href={link.href}
										className='block rounded-md px-3 py-2 text-sm font-medium text-tertiary-600 transition-colors hover:bg-tertiary-50 hover:text-primary'
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</div>
				)}
			</nav>
		</header>
	);
}
