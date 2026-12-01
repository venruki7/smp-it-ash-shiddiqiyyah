<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class GalleryController extends Controller
{
    public function index()
    {
        return Inertia::render('dashboard/gallery/index', [
            'galleries' => Gallery::latest()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('dashboard/gallery/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:5120',
            'is_published' => 'boolean',
        ]);

        $validated['image'] = $request->file('image')
            ->store('gallery', 'public');

        $validated['is_published'] = $request->boolean('is_published');

        Gallery::create($validated);

        return redirect()->route('gallery.index')
            ->with('success', 'Foto berhasil ditambahkan.');
    }

    public function edit(Gallery $gallery)
    {
        return Inertia::render('dashboard/gallery/edit', [
            'gallery' => $gallery,
        ]);
    }

    public function update(Request $request, Gallery $gallery)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'is_published' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            Storage::disk('public')->delete($gallery->image);

            $validated['image'] = $request->file('image')
                ->store('gallery', 'public');
        } else {
            unset($validated['image']);
        }

        $validated['is_published'] = $request->boolean('is_published');

        $gallery->update($validated);

        return redirect()->route('gallery.index')
            ->with('success', 'Foto berhasil diperbarui.');
    }

    public function destroy(Gallery $gallery)
    {
        Storage::disk('public')->delete($gallery->image);

        $gallery->delete();

        return redirect()->route('gallery.index')
            ->with('success', 'Foto berhasil dihapus.');
    }
}
