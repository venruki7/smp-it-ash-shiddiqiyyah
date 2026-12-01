<?php

use Illuminate\Support\Facades\Route;
use App\Models\News;
use App\Models\Program;
use App\Models\Gallery;
use App\Models\Event;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\SchoolProfileController;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\DigitalLinkController;
use Inertia\Inertia;

Route::get('/', function () {
    $news = News::where('is_published', true)
        ->latest('published_at')
        ->take(3)
        ->get();

    $galleries = Gallery::where('is_published', true)
        ->latest()
        ->take(6)
        ->get();

    $profile = \App\Models\SchoolProfile::first();

    $programs = Program::where('is_published', true)
    ->latest()
    ->take(6)
    ->get();

    $events = Event::where('is_published', true)
    ->whereDate('event_date', '>=', now()->toDateString())
    ->orderBy('event_date')
    ->take(6)
    ->get();
    
    return Inertia::render('welcome', [
        'news' => $news,
        'galleries' => $galleries,
        'profile' => $profile,
        'programs' => $programs,
        'events' => $events,
        'digitalLinks' => \App\Models\DigitalLink::where('is_active', true)
    ->orderBy('category')
    ->orderBy('sort_order')
    ->get(),
    ]);
})->name('home');

Route::get('/profil', [SchoolProfileController::class, 'show'])
    ->name('school-profile.public');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
    return Inertia::render('dashboard', [
        'stats' => [
            'news' => News::count(),
            'published_news' => News::where('is_published', true)->count(),

            'gallery' => Gallery::count(),
            'published_gallery' => Gallery::where('is_published', true)->count(),

            'programs' => Program::count(),
            'published_programs' => Program::where('is_published', true)->count(),

            'events' => Event::count(),
            'published_events' => Event::where('is_published', true)->count(),
        ],
    ]);
})->name('dashboard');

    Route::resource('news', NewsController::class);
    Route::resource('gallery', GalleryController::class);
    Route::get('/school-profile', [SchoolProfileController::class, 'edit'])
    ->name('school-profile.edit');
    Route::put('/school-profile', [SchoolProfileController::class, 'update'])
    ->name('school-profile.update');
    Route::resource('programs', ProgramController::class);
    Route::resource('events', EventController::class)
    ->except(['show']);
    Route::resource('digital-links', DigitalLinkController::class)
    ->except(['show']);
    Route::post('/digital-links/upload-image', [DigitalLinkController::class, 'uploadImage',])
    ->name('digital-links.upload-image');
});

Route::get('/program/{slug}', [ProgramController::class, 'publicShow'])
    ->name('programs.public.show');
    
Route::get('/berita', function () {
    $news = News::where('is_published', true)
        ->latest('published_at')
        ->get();

    return Inertia::render('news/index', [
        'news' => $news,
    ]);
})->name('news.index');

Route::get('/galeri', function () {
    $galleries = Gallery::where('is_published', true)
        ->latest()
        ->get();

    return Inertia::render('gallery/index', [
        'galleries' => $galleries,
    ]);
})->name('gallery.public');

Route::get('/agenda', function () {
    $events = Event::where('is_published', true)
        ->orderBy('event_date', 'desc')
        ->get();

    return Inertia::render('events/index', [
        'events' => $events,
    ]);
})->name('events.public');

Route::get('/agenda/{slug}', function ($slug) {
    $event = Event::where('slug', $slug)
        ->where('is_published', true)
        ->firstOrFail();

    return Inertia::render('events/show', [
        'event' => $event,
    ]);
})->name('events.show');

Route::get('/berita/{slug}', function ($slug) {
    $news = News::where('slug', $slug)
        ->where('is_published', true)
        ->firstOrFail();

    return Inertia::render('news/show', [
        'news' => $news,
    ]);
})->name('news.show');

Route::get('/pusat-digital/{slug}', [DigitalLinkController::class, 'show'])
    ->name('digital-links.show');

require __DIR__.'/settings.php';
