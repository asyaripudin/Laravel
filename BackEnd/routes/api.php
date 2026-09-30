<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\{KaryawanController, UserController};

Route::apiResource('users', UserController::class);
Route::patch('users/{nik}/deactivate', [UserController::class, 'delete']);
Route::apiResource('karyawans', KaryawanController::class);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');




