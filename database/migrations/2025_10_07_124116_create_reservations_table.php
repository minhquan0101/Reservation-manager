<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('reservations', function (Blueprint $table) {
            $table->id(); // id increments
            $table->string('customer_name', 100);      // tên khách
            $table->string('phone', 20);               // số điện thoại
            $table->unsignedInteger('party_size');     // số người
            $table->dateTime('reserved_at');           // thời gian đặt bàn
            // dùng string để dễ deploy ở mọi DB, vẫn đảm bảo 4 trạng thái qua validate:
            $table->string('status', 20)->default('pending'); // pending|confirmed|seated|canceled
            $table->timestamps();
            $table->index(['reserved_at', 'status']);
        });
    }
    public function down(): void {
        Schema::dropIfExists('reservations');
    }
};
