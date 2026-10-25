<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\{AuthController, DatabaseInfoController, KaryawanController, UserController};

// =========================
// PUBLIC
// =========================

Route::get('/database-info', [DatabaseInfoController::class, 'index']);

Route::get('/users/get-nik', [UserController::class, 'GetNik']);

Route::post('/login', [AuthController::class, 'login']);


// =========================
// CRUD TESTING - TANPA JWT
// =========================

// Karyawan
Route::get('/karyawans/list', [KaryawanController::class, 'index']);
Route::post('/karyawans/add', [KaryawanController::class, 'store']);
Route::get('/karyawans/{id}', [KaryawanController::class, 'show']);
Route::put('/karyawans/update/{id}', [KaryawanController::class, 'update']);

// User
Route::get('/users/list', [UserController::class, 'index']);
Route::post('/users/add', [UserController::class, 'store']);
Route::get('/users/{id}', [UserController::class, 'show']);
Route::put('/users/update/{id}', [UserController::class, 'update']);
Route::patch('/users/{nik}/deactivate', [UserController::class, 'delete']);
Route::get('/users/{id}/profile', [UserController::class, 'profile']);
Route::put('/users/{id}/profile', [UserController::class, 'updateProfile']);

// =========================
// JWT PROTECTED
// =========================

Route::middleware('jwt.auth')->group(function () {

    // Nanti endpoint yang membutuhkan login
    // diletakkan di sini.

});
/* cek versi php di server/vercel
Route::get('/php-version-check', function () {
    return response()->json([
        'php_version' => PHP_VERSION,
        'php_sapi' => PHP_SAPI,
    ]);
});
*/
