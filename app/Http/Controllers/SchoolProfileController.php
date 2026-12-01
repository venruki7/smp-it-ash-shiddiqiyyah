<?php

namespace App\Http\Controllers;

use App\Models\SchoolProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\Gallery;
use App\Models\DigitalLink;
use Inertia\Inertia;

class SchoolProfileController extends Controller
{
    public function edit()
    {
        $profile = SchoolProfile::first();

        return Inertia::render('dashboard/school-profile/edit', [
            'profile' => $profile,
        ]);
    }

    public function update(Request $request)
{
    $validated = $request->validate([
        'school_name' => 'required|string|max:255',
        'tagline' => 'nullable|string|max:255',
        'history' => 'nullable|string',
        'vision' => 'nullable|string',
        'mission' => 'nullable|string',
        'address' => 'nullable|string',
        'phone' => 'nullable|string|max:30',
        'email' => 'nullable|email|max:255',
        'logo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
        'hero_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
    ]);

    $profile = SchoolProfile::first();

    if (!$profile) {
        $profile = new SchoolProfile();
    }

    if ($request->hasFile('logo')) {
        if ($profile->logo) {
            Storage::disk('public')->delete($profile->logo);
        }

        $validated['logo'] = $request->file('logo')
            ->store('school', 'public');
    } else {
        unset($validated['logo']);
    }

    if ($request->hasFile('hero_image')) {
        if ($profile->hero_image) {
            Storage::disk('public')->delete($profile->hero_image);
        }

        $validated['hero_image'] = $request->file('hero_image')
            ->store('school/hero', 'public');
    } else {
        unset($validated['hero_image']);
    }

    $profile->fill($validated);
    $profile->save();

    return redirect()
    ->route('school-profile.edit')
    ->with('success', 'Perubahan berhasil disimpan.');
}

    public function show()
{
    $profile = SchoolProfile::first();

    $galleries = Gallery::where('is_published', true)
        ->latest()
        ->get();

    $digitalLinks = DigitalLink::where('is_active', true)
    ->orderBy('sort_order')
    ->get();

    return Inertia::render('profil/index', [
        'profile' => $profile,
        'galleries' => $galleries,
        'digitalLinks' => $digitalLinks,
    ]);
}
}
