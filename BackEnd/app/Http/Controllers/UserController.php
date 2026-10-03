<?php

namespace App\Http\Controllers;

use Illuminate\Http\{JsonResponse, Request};
use Illuminate\Support\Facades\Hash;

use App\Models\User;
use OpenApi\Attributes as OA;

class UserController extends Controller
{

    #[OA\Get(
        path: '/api/users/list',
        summary: 'Menampilkan daftar user aktif',
        tags: ['Users'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Daftar user aktif'
            )
        ]
    )]

    public function index(): JsonResponse
    {
        //$users = User::all();
        $users = User::where('is_active', true)->get();

        return response()->json($users);
    }

    #[OA\Post(
        path: '/api/users/add',
        summary: 'Membuat user baru',
        tags: ['Users'],
        security: [['bearerAuth' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['nik', 'username', 'password', 'role'],
                properties: [
                    new OA\Property(
                        property: 'nik',
                        type: 'string',
                        example: '2025000006'
                    ),
                    new OA\Property(
                        property: 'username',
                        type: 'string',
                        example: 'Andi'
                    ),
                    new OA\Property(
                        property: 'password',
                        type: 'string',
                        format: 'password',
                        example: '12345678'
                    ),
                    new OA\Property(
                        property: 'role',
                        type: 'string',
                        example: 'Staff'
                    ),
                    new OA\Property(
                        property: 'is_active',
                        type: 'boolean',
                        example: true
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'User berhasil dibuat'
            )
        ]
    )]

    public function store(Request $request): JsonResponse
    {
        $user = User::create([
            'nik' => $request->nik,
            'username' => $request->username,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'is_active' => $request->is_active ?? true,
        ]);

        return response()->json($user, 201);
    }

    #[OA\Get(
        path: '/api/users/get/{id}',
        summary: 'Menampilkan user berdasarkan ID',
        tags: ['Users'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(
                name: 'id',
                description: 'ID user',
                in: 'path',
                required: true,
                schema: new OA\Schema(type: 'integer'),
                example: 3
            )
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'User ditemukan'
            ),
            new OA\Response(
                response: 404,
                description: 'User tidak ditemukan'
            )
        ]
    )]

    public function show(string $id): JsonResponse
    {
        $user = User::findOrFail($id);

        return response()->json($user);
    }

    #[OA\Put(
        path: '/api/users/update/{id}',
        summary: 'Mengubah data user',
        tags: ['Users'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(
                name: 'id',
                description: 'ID user',
                in: 'path',
                required: true,
                schema: new OA\Schema(type: 'integer'),
                example: 3
            )
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                properties: [
                    new OA\Property(
                        property: 'nik',
                        type: 'string',
                        example: '2025000003'
                    ),
                    new OA\Property(
                        property: 'username',
                        type: 'string',
                        example: 'Rita'
                    ),
                    new OA\Property(
                        property: 'role',
                        type: 'string',
                        example: 'Staff'
                    ),
                    new OA\Property(
                        property: 'is_active',
                        type: 'boolean',
                        example: true
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'User berhasil diperbarui'
            ),
            new OA\Response(
                response: 404,
                description: 'User tidak ditemukan'
            )
        ]
    )]

    public function update(Request $request, string $id): JsonResponse
    {
        $user = User::findOrFail($id);

        $user->update([
            'nik' => $request->nik,
            'username' => $request->username,
            'role' => $request->role,
            'password' => Hash::make($request->password),
            'is_active' => $request->is_active,
        ]);

        return response()->json($user);
    }

    #[OA\Patch(
        path: '/api/users/{nik}/deactivate',
        summary: 'Menonaktifkan user',
        description: 'Mengubah status user menjadi tidak aktif berdasarkan NIK.',
        tags: ['Users'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(
                name: 'nik',
                description: 'NIK user yang akan dinonaktifkan',
                in: 'path',
                required: true,
                schema: new OA\Schema(type: 'string'),
                example: '2025000005'
            )
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'User berhasil dinonaktifkan'
            ),
            new OA\Response(
                response: 404,
                description: 'User tidak ditemukan'
            )
        ]
    )]

    public function delete(string $nik): JsonResponse
    {
        $user = User::where('nik', $nik)->firstOrFail();
        $user->update([
            'is_active' => false,
        ]);

        return response()->json($user);
    }

    #[OA\Get(
        path: '/api/users/get-nik',
        summary: 'Menampilkan NIK berikutnya dari daftar user',
        tags: ['Users'],
        responses: [
            new OA\Response(
                response: 200,
                description: 'NIK berikutnya'
            )
        ]
    )]
    public function GetNik(): JsonResponse
    {
        $user = User::orderBy('nik', 'desc')->first();

        if (!$user) {
            return response()->json('2025000001');
        }

        $nextNik = (int) $user->nik + 1;

        return response()->json((string) $nextNik);
    }
    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
