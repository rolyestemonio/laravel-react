<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Redirect;

class BlogController extends Controller
{
    public function index()
    {
        $blogs = Blog::with(['user', 'category'])
            ->where('published', true)
            ->latest()
            ->paginate(12);

        return Inertia::render('Blogs/Index', [
            'blogs' => $blogs,
        ]);
    }

    public function show(Blog $blog)
    {
        $blog->load(['user', 'category']);
        
        return Inertia::render('Blogs/Show', [
            'blog' => $blog,
        ]);
    }

    public function create()
    {
        $this->authorize('create', Blog::class);
        
        $categories = Category::all();
        
        return Inertia::render('Blogs/Create', [
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $this->authorize('create', Blog::class);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('blog-images', 'public');
        }

        $validated['user_id'] = auth()->id();

        Blog::create($validated);

        return Redirect::route('blogs.index')->with('success', 'Blog created successfully!');
    }

    public function edit(Blog $blog)
    {
        $this->authorize('update', $blog);
        
        $categories = Category::all();
        
        return Inertia::render('Blogs/Edit', [
            'blog' => $blog,
            'categories' => $categories,
        ]);
    }

    public function update(Request $request, Blog $blog)
    {
        $this->authorize('update', $blog);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // Delete old image
            if ($blog->image) {
                Storage::disk('public')->delete($blog->image);
            }
            $validated['image'] = $request->file('image')->store('blog-images', 'public');
        }

        $blog->update($validated);

        return Redirect::route('blogs.index')->with('success', 'Blog updated successfully!');
    }

    public function destroy(Blog $blog)
    {
        $this->authorize('delete', $blog);

        if ($blog->image) {
            Storage::disk('public')->delete($blog->image);
        }

        $blog->delete();

        return Redirect::route('blogs.index')->with('success', 'Blog deleted successfully!');
    }
}