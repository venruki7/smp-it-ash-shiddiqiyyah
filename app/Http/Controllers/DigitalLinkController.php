<?php

namespace App\Http\Controllers;

use App\Models\DigitalLink;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class DigitalLinkController extends Controller
{
    public function index()
    {
        return Inertia::render('dashboard/digital-links/index', [
            'digitalLinks' => DigitalLink::orderBy('sort_order')
                ->orderBy('id')
                ->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('dashboard/digital-links/create');
    }

    public function store(Request $request)
{
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'nullable|string|max:1000',
        'category' => 'required|string|max:255',
        'url' => 'nullable|url|max:2048',
        'content' => 'nullable|string',
        'image_data' => 'nullable|string|max:7000000',
        'sort_order' => 'required|integer|min:0',
        'is_active' => 'required|boolean',
    ]);

    $validated['slug'] = $this->makeUniqueSlug($validated['title']);

    $imageData = $validated['image_data'] ?? null;
    unset($validated['image_data']);

    if ($imageData) {
        $validated['image'] = $this->saveBase64Image(
            $imageData,
            'digital-links'
        );
    }

    DigitalLink::create($validated);

    return redirect()
        ->route('digital-links.index')
        ->with('success', 'Tautan Pusat Digital berhasil ditambahkan.');
}

    public function edit(DigitalLink $digitalLink)
    {
        return Inertia::render('dashboard/digital-links/edit', [
            'digitalLink' => $digitalLink,
        ]);
    }

    public function update(Request $request, DigitalLink $digitalLink)
{
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'nullable|string|max:1000',
        'category' => 'required|string|max:255',
        'url' => 'nullable|url|max:2048',
        'content' => 'nullable|string',
        'image_data' => 'nullable|string|max:7000000',
        'sort_order' => 'required|integer|min:0',
        'is_active' => 'required|boolean',
    ]);

    $validated['slug'] = $this->makeUniqueSlug(
        $validated['title'],
        $digitalLink->id
    );

    $imageData = $validated['image_data'] ?? null;
    unset($validated['image_data']);

    if ($imageData) {
        $newImage = $this->saveBase64Image(
            $imageData,
            'digital-links'
        );

        if ($digitalLink->image) {
            Storage::disk('public')->delete($digitalLink->image);
        }

        $validated['image'] = $newImage;
    }

    $digitalLink->update($validated);

    return redirect()->route('digital-links.index')
    ->with('success', 'Perubahan berhasil disimpan.');
}

    public function show(string $slug)
{
    $digitalLink = DigitalLink::where('slug', $slug)
        ->where('is_active', true)
        ->firstOrFail();

    return Inertia::render('digital-links/show', [
        'digitalLink' => $digitalLink,
    ]);
}

public function uploadImage(Request $request)
{
    $validated = $request->validate([
        'image_data' => 'required|string|max:7000000',
    ]);

    $path = $this->saveBase64Image(
        $validated['image_data'],
        'digital-links/content'
    );

    return response()->json([
        'url' => asset('storage/' . $path),
    ]);
}

    public function destroy(DigitalLink $digitalLink)
    {
        if ($digitalLink->image) {
            Storage::disk('public')->delete($digitalLink->image);
        }

        $digitalLink->delete();

        return redirect()
            ->route('digital-links.index')
            ->with('success', 'Tautan Pusat Digital berhasil dihapus.');
    }

    private function saveBase64Image(string $imageData, string $folder): string
{
    if (!preg_match(
        '/^data:image\/(jpeg|jpg|png|webp);base64,/',
        $imageData,
        $matches
    )) {
        abort(422, 'Format gambar tidak valid.');
    }

    $base64 = substr($imageData, strpos($imageData, ',') + 1);
    $image = base64_decode($base64, true);

    if ($image === false) {
        abort(422, 'Data gambar tidak valid.');
    }

    if (strlen($image) > 5 * 1024 * 1024) {
        abort(422, 'Ukuran gambar maksimal 5 MB.');
    }

    $mime = (new \finfo(FILEINFO_MIME_TYPE))->buffer($image);

    $extensions = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
    ];

    if (!isset($extensions[$mime])) {
        abort(422, 'Format gambar harus JPG, PNG, atau WEBP.');
    }

    $filename = Str::uuid() . '.' . $extensions[$mime];
    $path = $folder . '/' . $filename;

    Storage::disk('public')->put($path, $image);

    return $path;
}

    private function makeUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        while (
            DigitalLink::where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter++;
        }

        return $slug;
    }
}
