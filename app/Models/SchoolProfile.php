<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SchoolProfile extends Model
{
    protected $fillable = [
    'school_name',
    'tagline',
    'history',
    'vision',
    'mission',
    'address',
    'phone',
    'email',
    'logo',
    'hero_image',
];
}
