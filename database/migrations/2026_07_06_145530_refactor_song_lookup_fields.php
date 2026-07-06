<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('songs', function (Blueprint $table) {

            $table->foreignId('genre_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();
        
            $table->foreignId('language_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();
        
            $table->foreignId('style_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();
        
            $table->dropColumn([
                'genre',
                'language',
                'style',
            ]);
        
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
