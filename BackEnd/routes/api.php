<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\{AuthController, DatabaseInfoController, KaryawanController, UserController};

Route::get('/database-info', [DatabaseInfoController::class, 'index']);
Route::apiResource('users', UserController::class);
Route::patch('users/{nik}/deactivate', [UserController::class, 'delete']);
//Route::apiResource('karyawans', KaryawanController::class);
Route::middleware('jwt.auth')->group(function () {
    Route::get('/users/nik', [UserController::class, 'GetNik']);
    Route::apiResource('users', UserController::class);
    Route::patch(
        'users/{nik}/deactivate',
        [UserController::class, 'delete']
    );
    Route::apiResource('karyawans', KaryawanController::class);
});
Route::post('/login', [AuthController::class, 'login']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');




