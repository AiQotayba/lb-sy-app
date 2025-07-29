export default function Loading() {
    return (
        <div className="space-y-20 bg-white font-sans" dir="rtl" lang="ar">
            {/* Hero Section Skeleton */}
            <section className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-8 py-16 max-w-7xl border-b-4 border-[#E53935] rounded-b-3xl shadow-lg bg-gradient-to-tr from-white to-gray-50">
                <div className="flex-1 space-y-8 text-center lg:text-right">
                    <div className="h-16 bg-gray-200 rounded animate-pulse mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-6"></div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-end">
                        <div className="h-12 bg-gray-200 rounded-full animate-pulse w-32"></div>
                        <div className="h-12 bg-gray-200 rounded-full animate-pulse w-32"></div>
                    </div>
                </div>
                <div className="flex-1 flex justify-center items-center">
                    <div className="w-32 h-32 bg-gray-200 rounded-full animate-pulse"></div>
                </div>
            </section>

            {/* About Section Skeleton */}
            <section className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8 max-w-7xl pb-12">
                <div className="flex-1 flex justify-center">
                    <div className="w-80 h-60 bg-gray-200 rounded-2xl animate-pulse"></div>
                </div>
                <div className="flex-1 space-y-4 text-right">
                    <div className="h-8 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                </div>
            </section>

            {/* Categories Section Skeleton */}
            <section className="container mx-auto px-4 max-w-7xl py-12">
                <div className="text-center mb-12">
                    <div className="h-8 bg-gray-200 rounded animate-pulse mb-4 mx-auto w-48"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse max-w-2xl mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="border-2 border-[#E53935] rounded-2xl p-6 text-center bg-white">
                            <div className="w-24 h-24 bg-gray-200 rounded-full animate-pulse mx-auto mb-4"></div>
                            <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mx-auto"></div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Products Section Skeleton */}
            <section className="container mx-auto px-4 max-w-7xl py-12">
                <div className="text-center mb-12">
                    <div className="h-8 bg-gray-200 rounded animate-pulse mb-4 mx-auto w-32"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse max-w-2xl mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="border-2 border-[#E53935] rounded-2xl p-6 bg-white">
                            <div className="w-full h-48 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
                            <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse mb-4"></div>
                            <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section Skeleton */}
            <section className="container mx-auto px-4 py-16 text-center bg-gradient-to-r from-[#ffebee] to-white rounded-2xl shadow-inner border-2 border-[#E53935] max-w-4xl">
                <div className="h-8 bg-gray-200 rounded animate-pulse mb-4 mx-auto w-48"></div>
                <div className="h-6 bg-gray-200 rounded animate-pulse mb-6 max-w-md mx-auto"></div>
                <div className="h-12 bg-gray-200 rounded-full animate-pulse w-48 mx-auto"></div>
            </section>
        </div>
    )
} 