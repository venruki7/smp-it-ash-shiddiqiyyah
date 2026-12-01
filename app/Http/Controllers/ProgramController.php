<?php

namespace App\Http\Controllers;

use App\Models\Program;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProgramController extends Controller
{
    public function index()
    {
        return Inertia::render('dashboard/programs/index', [
            'programs' => Program::latest()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('dashboard/programs/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'is_published' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($validated['title']);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('programs', 'public');
        }

        $validated['is_published'] = $request->boolean('is_published');

        Program::create($validated);

        return redirect()->route('programs.index')
            ->with('success', 'Program berhasil ditambahkan.');
    }

    public function publicShow(string $slug)
{
    $program = Program::where('slug', $slug)
        ->where('is_published', true)
        ->firstOrFail();

    return Inertia::render('programs/show', [
        'program' => $program,
    ]);
}
    public function edit(Program $program)
    {
        return Inertia::render('dashboard/programs/edit', [
            'program' => $program,
        ]);
    }

    public function update(Request $request, Program $program)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'is_published' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($validated['title']);

        if ($request->hasFile('image')) {
            if ($program->image) {
                Storage::disk('public')->delete($program->image);
            }

            $validated['image'] = $request->file('image')->store('programs', 'public');
        } else {
            unset($validated['image']);
        }

        $validated['is_published'] = $request->boolean('is_published');

        $program->update($validated);

        return redirect()->route('programs.index')
            ->with('success', 'Program berhasil diperbarui.');
    }

    public function destroy(Program $program)
    {
        if ($program->image) {
            Storage::disk('public')->delete($program->image);
        }

        $program->delete();

        return redirect()->route('programs.index')
            ->with('success', 'Program berhasil dihapus.');
    }
}