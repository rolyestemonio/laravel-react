import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function Index({ auth, blogs }) {
    const Layout = auth.user ? AuthenticatedLayout : GuestLayout;
    
    const layoutProps = auth.user ? {
        user: auth.user,
        header: (
            <div className="flex justify-between items-center">
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    All Blogs
                </h2>
                <Link
                    href="/blogs/create"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-500"
                >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Create Blog
                </Link>
            </div>
        )
    } : {};

    console.log(blogs);

    return (
        <Layout {...layoutProps}>
            <Head title="Blogs" />

            {!auth.user && (
                <div className="bg-white border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex justify-between items-center">
                            <h1 className="text-2xl font-bold text-gray-900">All Blogs</h1>
                            <Link
                                href="/login"
                                className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-500"
                            >
                                Login to Create Blog
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {blogs.data && blogs.data.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {blogs.data.map((blog) => (
                                <div
                                    key={blog.id}
                                    className="bg-white overflow-hidden shadow-sm sm:rounded-lg"
                                >
                                    {blog.image && (
                                        <img
                                            src={`/storage/${blog.image}`}
                                            alt={blog.title}
                                            className="w-full h-48 object-cover"
                                        />
                                    )}
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                {blog.category?.name}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {new Date(blog.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            {blog.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                            {blog.description.substring(0, 150)}...
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-500">
                                                By {blog.user?.name}
                                            </span>
                                            <Link
                                                href={`/blogs/${blog.id}`}
                                                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                            >
                                                Read More
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No blogs found</h3>
                            <p className="text-gray-600">Be the first to create a blog post!</p>
                        </div>
                    )}

                    {/* Pagination */}
                    {blogs.links && blogs.links.length > 3 && (
                        <div className="mt-8">
                            <div className="flex justify-center">
                                {blogs.links.map((link, index) => (
                                    link.url ? (
                                        <Link
                                            key={index}
                                            href={link.url}
                                            className={`px-3 py-2 mx-1 text-sm ${
                                                link.active
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            } rounded`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ) : (
                                        <span
                                            key={index}
                                            className="px-3 py-2 mx-1 text-sm bg-gray-100 text-gray-400 rounded cursor-not-allowed"
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    )
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}