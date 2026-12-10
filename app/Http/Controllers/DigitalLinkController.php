<?php

namespace App\Http\Controllers;

use App\Models\DigitalLink;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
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
            'url' => $this->urlValidationRules(),
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
        ]);

        $validated['slug'] = $this->makeUniqueSlug($validated['title']);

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
            'url' => $this->urlValidationRules(),
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
        ]);

        $validated['slug'] = $this->makeUniqueSlug(
            $validated['title'],
            $digitalLink->id
        );

        $digitalLink->update($validated);

        return redirect()
            ->route('digital-links.index')
            ->with('success', 'Perubahan berhasil disimpan.');
    }

    public function destroy(DigitalLink $digitalLink)
    {
        // Hapus gambar lama jika masih tersimpan.
        if ($digitalLink->image) {
            Storage::disk('public')->delete($digitalLink->image);
        }

        $digitalLink->delete();

        return redirect()
            ->route('digital-links.index')
            ->with('success', 'Tautan Pusat Digital berhasil dihapus.');
    }

    /**
     * Validasi URL eksternal dan path internal.
     */
    private function urlValidationRules(): array
    {
        return [
            'required',
            'string',
            'max:2048',
            function ($attribute, $value, $fail) {
                // Mengizinkan path internal seperti /login.
                if (str_starts_with($value, '/')) {
                    if (
                        str_starts_with($value, '//') ||
                        str_contains($value, '\\') ||
                        preg_match('/[\s?#]/', $value)
                    ) {
                        $fail('URL internal tidak valid.');
                    }

                    return;
                }

                // URL eksternal harus menggunakan HTTP atau HTTPS.
                if (
                    !filter_var($value, FILTER_VALIDATE_URL) ||
                    !in_array(
                        strtolower(parse_url($value, PHP_URL_SCHEME) ?? ''),
                        ['http', 'https'],
                        true
                    )
                ) {
                    $fail('URL harus berupa alamat HTTP, HTTPS, atau path internal yang valid.');
                }
            },
        ];
    }

    private function makeUniqueSlug(
        string $title,
        ?int $ignoreId = null
    ): string {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        while (
            DigitalLink::where('slug', $slug)
                ->when(
                    $ignoreId,
                    fn ($query) => $query->where('id', '!=', $ignoreId)
                )
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter++;
        }

        return $slug;
    }
}
