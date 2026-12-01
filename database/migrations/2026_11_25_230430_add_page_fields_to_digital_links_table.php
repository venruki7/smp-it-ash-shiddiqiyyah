<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('digital_links', function (Blueprint $table) {
            $table->string('slug')->nullable()->unique();
            $table->longText('content')->nullable();
            $table->string('image')->nullable();
        });

        $links = DB::table('digital_links')->orderBy('id')->get();

        foreach ($links as $link) {
            $baseSlug = Str::slug($link->title);
            $slug = $baseSlug;
            $counter = 1;

            while (
                DB::table('digital_links')
                    ->where('slug', $slug)
                    ->exists()
            ) {
                $slug = $baseSlug . '-' . $counter++;
            }

            DB::table('digital_links')
                ->where('id', $link->id)
                ->update(['slug' => $slug]);
        }
    }

    public function down(): void
    {
        Schema::table('digital_links', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->dropColumn(['slug', 'content', 'image']);
        });
    }
};