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
// JWT PROTECTED
// =========================

Route::middleware('jwt.auth')->group(function () {

    Route::get('/users/list', [UserController::class, 'index']);

    Route::post('/users/add', [UserController::class, 'store']);

    Route::get('/users/get/{id}', [UserController::class, 'show']);

    Route::put('/users/update/{id}', [UserController::class, 'update']);

    Route::patch(
        '/users/{nik}/deactivate',
        [UserController::class, 'delete']
    );

    Route::get('/karyawans/list', [KaryawanController::class, 'index']);
    Route::post('/karyawans/add', [KaryawanController::class, 'store']);
    Route::get('/karyawans/{id}', [KaryawanController::class, 'show']);
    Route::put('/karyawans/update/{id}', [KaryawanController::class, 'update']);
});
