<?php

// Mengimpor Route untuk mendefinisikan URL dan menghubungkannya dengan fungsi atau controller.
use Illuminate\Support\Facades\Route;

// Mengimpor model untuk mengambil data dari tabel database.
use App\Models\News;
use App\Models\Program;
use App\Models\Gallery;
use App\Models\Event;

// Mengimpor controller untuk mengelola fitur website.
use App\Http\Controllers\NewsController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\SchoolProfileController;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\DigitalLinkController;

// Mengimpor Inertia untuk menampilkan halaman React melalui Laravel.
use Inertia\Inertia;


// ============================================================
// HALAMAN BERANDA
// ============================================================

// Route untuk menampilkan halaman utama website.
Route::get('/', function () {

    // Mengambil maksimal 3 berita yang sudah dipublikasikan.
    // Berita diurutkan berdasarkan tanggal publikasi terbaru.
    $news = News::where('is_published', true)
        ->latest('published_at')
        ->take(3)
        ->get();

    // Mengambil maksimal 6 foto galeri yang sudah dipublikasikan.
    // Data diurutkan berdasarkan waktu pembuatan terbaru.
    $galleries = Gallery::where('is_published', true)
        ->latest()
        ->take(6)
        ->get();

    // Mengambil data profil sekolah pertama dari database.
    $profile = \App\Models\SchoolProfile::first();

    // Mengambil maksimal 6 program sekolah yang sudah dipublikasikan.
    // Data diurutkan berdasarkan waktu pembuatan terbaru.
    $programs = Program::where('is_published', true)
        ->latest()
        ->take(6)
        ->get();

    // Mengambil maksimal 6 agenda yang sudah dipublikasikan
    // dan memiliki tanggal pelaksanaan hari ini atau setelahnya.
    // Agenda diurutkan berdasarkan tanggal pelaksanaan paling dekat.
    $events = Event::where('is_published', true)
        ->whereDate('event_date', '>=', now()->toDateString())
        ->orderBy('event_date')
        ->take(6)
        ->get();

    // Menampilkan halaman welcome.tsx melalui Inertia
    // sekaligus mengirimkan data yang diperlukan halaman tersebut.
    return Inertia::render('welcome', [
        'news' => $news, // Data berita terbaru.
        'galleries' => $galleries, // Data galeri sekolah.
        'profile' => $profile, // Data profil sekolah.
        'programs' => $programs, // Data program sekolah.
        'events' => $events, // Data agenda sekolah.

        // Mengambil semua tautan digital yang berstatus aktif.
        // Data diurutkan berdasarkan kategori dan urutan tampil.
        'digitalLinks' => \App\Models\DigitalLink::where('is_active', true)
            ->orderBy('category')
            ->orderBy('sort_order')
            ->get(),
    ]);

})->name('home'); // Memberikan nama "home" pada route halaman beranda.


// ============================================================
// HALAMAN PROFIL SEKOLAH
// ============================================================

// Route untuk menampilkan informasi profil sekolah kepada pengunjung.
// Proses pengambilan data ditangani oleh SchoolProfileController.
Route::get('/profil', [SchoolProfileController::class, 'show'])
    ->name('school-profile.public');


// ============================================================
// ROUTE ADMIN / DASHBOARD
// ============================================================

// Middleware auth dan verified memastikan pengguna sudah login
// serta memiliki alamat email yang terverifikasi.
Route::middleware(['auth', 'verified'])->group(function () {

    // Route untuk menampilkan halaman dashboard admin.
    Route::get('dashboard', function () {

        // Menampilkan halaman dashboard beserta statistik website.
        return Inertia::render('dashboard', [
            'stats' => [

                // Menghitung seluruh berita dan berita yang sudah dipublikasikan.
                'news' => News::count(),
                'published_news' => News::where('is_published', true)->count(),

                // Menghitung seluruh foto galeri dan foto yang sudah dipublikasikan.
                'gallery' => Gallery::count(),
                'published_gallery' => Gallery::where('is_published', true)->count(),

                // Menghitung seluruh program dan program yang sudah dipublikasikan.
                'programs' => Program::count(),
                'published_programs' => Program::where('is_published', true)->count(),

                // Menghitung seluruh agenda dan agenda yang sudah dipublikasikan.
                'events' => Event::count(),
                'published_events' => Event::where('is_published', true)->count(),
            ],
        ]);

    })->name('dashboard'); // Memberikan nama "dashboard" pada route dashboard.


    // Route resource untuk mengelola berita.
    // Secara otomatis menyediakan route index, create, store,
    // show, edit, update, dan destroy.
    Route::resource('news', NewsController::class);

    // Route resource untuk mengelola galeri sekolah.
    Route::resource('gallery', GalleryController::class);

    // Route untuk menampilkan formulir pengeditan profil sekolah.
    Route::get('/school-profile', [SchoolProfileController::class, 'edit'])
        ->name('school-profile.edit');

    // Route untuk menyimpan perubahan data profil sekolah.
    Route::put('/school-profile', [SchoolProfileController::class, 'update'])
        ->name('school-profile.update');

    // Route resource untuk mengelola program sekolah.
    Route::resource('programs', ProgramController::class);

    // Route resource untuk mengelola agenda sekolah.
    // Route show tidak disertakan karena tidak diperlukan pada dashboard.
    Route::resource('events', EventController::class)
        ->except(['show']);

    // Route resource untuk mengelola tautan pusat digital.
    // Route show tidak disertakan karena halaman detail publik
    // menggunakan route tersendiri di bawah.
    Route::resource('digital-links', DigitalLinkController::class)
        ->except(['show']);

    // Route untuk mengunggah gambar pada fitur pusat digital.
    Route::post('/digital-links/upload-image', [DigitalLinkController::class, 'uploadImage'])
        ->name('digital-links.upload-image');
});


// ============================================================
// HALAMAN DETAIL PROGRAM SEKOLAH
// ============================================================

// Route untuk menampilkan detail program berdasarkan slug.
// Proses pengambilan data ditangani oleh ProgramController.
Route::get('/program/{slug}', [ProgramController::class, 'publicShow'])
    ->name('programs.public.show');


// ============================================================
// HALAMAN DAFTAR BERITA
// ============================================================

// Route untuk menampilkan seluruh berita yang sudah dipublikasikan.
Route::get('/berita', function () {

    // Mengambil seluruh berita yang sudah dipublikasikan.
    // Berita diurutkan berdasarkan tanggal publikasi terbaru.
    $news = News::where('is_published', true)
        ->latest('published_at')
        ->get();

    // Menampilkan halaman daftar berita dan mengirimkan data berita.
    return Inertia::render('news/index', [
        'news' => $news,
    ]);

})->name('news.index');


// ============================================================
// HALAMAN GALERI SEKOLAH
// ============================================================

// Route untuk menampilkan seluruh foto galeri yang sudah dipublikasikan.
Route::get('/galeri', function () {

    // Mengambil seluruh data galeri yang sudah dipublikasikan.
    // Foto diurutkan berdasarkan waktu pembuatan terbaru.
    $galleries = Gallery::where('is_published', true)
        ->latest()
        ->get();

    // Menampilkan halaman galeri dan mengirimkan data foto.
    return Inertia::render('gallery/index', [
        'galleries' => $galleries,
    ]);

})->name('gallery.public');


// ============================================================
// HALAMAN DAFTAR AGENDA
// ============================================================

// Route untuk menampilkan seluruh agenda yang sudah dipublikasikan.
Route::get('/agenda', function () {

    // Mengambil seluruh agenda yang sudah dipublikasikan.
    // Agenda diurutkan berdasarkan tanggal pelaksanaan terbaru.
    $events = Event::where('is_published', true)
        ->orderBy('event_date', 'desc')
        ->get();

    // Menampilkan halaman daftar agenda dan mengirimkan data agenda.
    return Inertia::render('events/index', [
        'events' => $events,
    ]);

})->name('events.public');


// ============================================================
// HALAMAN DETAIL AGENDA
// ============================================================

// Route untuk menampilkan detail agenda berdasarkan slug pada URL.
Route::get('/agenda/{slug}', function ($slug) {

    // Mencari agenda berdasarkan slug.
    // Agenda harus sudah dipublikasikan.
    // firstOrFail() akan menghasilkan halaman 404 jika data tidak ditemukan.
    $event = Event::where('slug', $slug)
        ->where('is_published', true)
        ->firstOrFail();

    // Menampilkan halaman detail agenda dan mengirimkan data agenda.
    return Inertia::render('events/show', [
        'event' => $event,
    ]);

})->name('events.show');


// ============================================================
// HALAMAN DETAIL BERITA
// ============================================================

// Route untuk menampilkan detail berita berdasarkan slug pada URL.
Route::get('/berita/{slug}', function ($slug) {

    // Mencari berita berdasarkan slug.
    // Berita harus sudah dipublikasikan.
    // firstOrFail() akan menghasilkan halaman 404 jika berita tidak ditemukan.
    $news = News::where('slug', $slug)
        ->where('is_published', true)
        ->firstOrFail();

    // Menampilkan halaman detail berita dan mengirimkan data berita.
    return Inertia::render('news/show', [
        'news' => $news,
    ]);

})->name('news.show');


// ============================================================
// HALAMAN DETAIL PUSAT DIGITAL
// ============================================================

// Route untuk menampilkan detail tautan pusat digital berdasarkan slug.
// Proses pengambilan data ditangani oleh DigitalLinkController.
Route::get('/pusat-digital/{slug}', [DigitalLinkController::class, 'show'])
    ->name('digital-links.show');


// ============================================================
// ROUTE PENGATURAN
// ============================================================

// Memuat seluruh route tambahan yang didefinisikan
// di dalam file settings.php.
require __DIR__.'/settings.php';
