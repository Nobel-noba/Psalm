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
        Schema::create('songs', function (Blueprint $table) {
            $table->id();
        
            $table->string('title');
            $table->string('artist');
        
            $table->string('slug')->unique();
        
            $table->string('album')->nullable();
            $table->string('genre')->nullable();
            $table->string('language')->nullable();
        
            $table->text('idea')->nullable();
        
            $table->string('transpose')->nullable();
            $table->string('original_key')->nullable();
            $table->string('style')->nullable();
        
            $table->enum('status', ['draft', 'published'])
                ->default('draft');
        
            $table->string('scraped_from')->nullable();
        
            $table->foreignId('created_by')
                ->constrained('users')
                ->cascadeOnDelete();
        
            $table->timestamps();
        
            $table->index('artist');
            $table->index('genre');
            $table->index('language');
            $table->index('status');
            $table->softDeletes();
            $table->fullText(['title', 'artist', 'album']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('songs');
    }
};
