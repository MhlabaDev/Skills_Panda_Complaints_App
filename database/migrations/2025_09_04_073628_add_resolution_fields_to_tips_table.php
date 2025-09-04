<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tips', function (Blueprint $table) {
            if (!Schema::hasColumn('tips', 'resolution_comment')) {
                $table->text('resolution_comment')->nullable();
            }

            if (!Schema::hasColumn('tips', 'resolved_at')) {
                $table->timestamp('resolved_at')->nullable();
            }

            if (!Schema::hasColumn('tips', 'resolved_by')) {
                $table->unsignedBigInteger('resolved_by')->nullable();
                $table->foreign('resolved_by')->references('id')->on('users')->nullOnDelete();
            }
        });
    }

    public function down(): void
    {
        Schema::table('tips', function (Blueprint $table) {
            $table->dropForeign(['resolved_by']);
            $table->dropColumn(['resolution_comment', 'resolved_at', 'resolved_by']);
        });
    }
};
