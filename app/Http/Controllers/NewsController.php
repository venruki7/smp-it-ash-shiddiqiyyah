<?php

namespace App\Http\Controllers;

use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class NewsController extends Controller
{
    public function index()
    {
        $news = News::latest()->paginate(10);

        return Inertia::render('dashboard/news/index', [
            'news' => $news,
        ]);
    }

    public function create()
    {
        return Inertia::render('dashboard/news/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'nullable|string|max:100',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'image' => 'nullable|string',
            'is_published' => 'required|boolean',
        ]);

        $validated['slug'] = Str::slug($validated['title'])
            . '-' . Str::random(5);

        $validated['published_at'] = $validated['is_published']
            ? now()
            : null;

        News::create($validated);

        return redirect()->route('news.index')
            ->with('success', 'Berita berhasil ditambahkan.');
    }

    public function edit(News $news)
    {
        return Inertia::render('dashboard/news/edit', [
            'item' => $news,
        ]);
    }

    public function update(Request $request, News $news)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'nullable|string|max:100',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'image' => 'nullable|string',
            'is_published' => 'required|boolean',
        ]);

        $validated['published_at'] = $validated['is_published']
            ? ($news->published_at ?? now())
            : null;

        $news->update($validated);

        return redirect()->route('news.index')
        ->with('success', 'Perubahan berhasil disimpan.');
    }

    public function destroy(News $news)
    {
        $news->delete();

        return redirect()->route('news.index')
            ->with('success', 'Berita berhasil dihapus.');
    }
}