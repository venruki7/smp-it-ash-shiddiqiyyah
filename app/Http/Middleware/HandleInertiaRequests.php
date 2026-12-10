<?php

namespace App\Http\Middleware;

use App\Models\SchoolProfile;
use App\Models\DigitalLink;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),

            'flash' => [
                'success' => fn () => $request->session()->get('success'),
            ],

            'name' => config('app.name'),

            'auth' => [
                'user' => $request->user(),
            ],

            'sidebarOpen' => ! $request->hasCookie('sidebar_state')
                || $request->cookie('sidebar_state') === 'true',

            'schoolProfile' => fn () => SchoolProfile::select('logo')->first(),

            'digitalLinks' => fn () => DigitalLink::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get([
                    'id',
                    'title',
                    'slug',
                    'description',
                    'category',
                    'url',
                    'is_active',
                ]),
        ];
    }
}
