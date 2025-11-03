import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function Show({ auth, blog }) {
    const Layout = auth.user ? AuthenticatedLayout : GuestLayout;
    const isOwner = auth.user && auth.user.id === blog.user.id;
    
    const layoutProps = auth.user ? {
        user: auth.user,
        header: (
            <div className="flex justify-between items-center">
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    {blog.title}
                </h2>
                {isOwner && (
                    <div className="flex space-x-2">
                        <Link
                            href={route('blogs.edit', blog.id)}
                            className="inline-flex items-center px-4 py-2 bg-yellow-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-yellow-500"
                        >
                            <PencilIcon className="h-4 w-4 mr-2" />
                            Edit
                        </Link>
                        <Link
                            href={route('blogs.destroy', blog.id)}
                            method="delete"
                            as="button"
                            className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-500"
                            onClick={(e) => {
                                if (!confirm('Are you sure you want to delete this blog?')) {
                                    e.preventDefault();
                                }
                            }}
                        >
                            <TrashIcon className="h-4 w-4 mr-2" />
                            Delete
                        </Link>
                    </div>
                )}
            </div>
        )
    } : {};

    return (
        <Layout {...layoutProps}>
            <Head title={blog.title} />

            {!auth.user && (
                <div className="bg-white border-b">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <h1 className="text-2xl font-bold text-gray-900">{blog.title}</h1>
                    </div>
                </div>
            )}

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        {blog.image && (
                            <img
                                src={`/storage/${blog.image}`}
                                alt={blog.title}
                                className="w-full h-64 object-cover"
                            />
                        )}
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {blog.category.name}
                                </span>
                                <span className="text-sm text-gray-500">
                                    {new Date(blog.created_at).toLocaleDateString()}
                                </span>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                {blog.title}
                            </h1>
                            <div className="flex items-center mb-6">
                                <span className="text-gray-600">
                                    By <span className="font-semibold">{blog.user.name}</span>
                                </span>
                            </div>
                            <div className="prose max-w-none">
                                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {blog.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}