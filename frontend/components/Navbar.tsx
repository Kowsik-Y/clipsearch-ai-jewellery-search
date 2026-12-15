"use client";

import { Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
	return (
		<nav className="bg-white shadow-md sticky top-0 z-40">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link
						href="/"
						className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent hover:from-purple-700 hover:to-indigo-700 transition-all"
					>
						<Image
							src=""
							alt="Jewellery Logo"
							width={80}
							height={0}
                            className="h-full"
						/>
					</Link>

					{/* Navigation Links */}
					<div className="flex items-center gap-6">
						<Link
							href="/"
							className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
						>
							Home
						</Link>
						<Link
							href="/search"
							className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
						>
							Browse
						</Link>
					</div>
				</div>
			</div>
		</nav>
	);
}
