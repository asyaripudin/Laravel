<?php

namespace App\Http\Controllers;

use Illuminate\Http\{JsonResponse, Request};
use Illuminate\Support\Facades\{Auth, Hash};

use App\Models\{Karyawan, User};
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
        $users = User::all();
        //$users = User::where('is_active', true)->get();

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
        path: '/api/users/{id}',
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

    public function show(string $nik): JsonResponse
    {
        $karyawan = Karyawan::where('nik', $nik)->firstOrFail();

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil ditemukan',
            'data' => $karyawan
        ], 200);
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

    #[
        OA\Get(
            path: '/api/users/{id}/profile',
            operationId: 'getUserProfile',
            summary: 'Menampilkan user profile berdasarkan ID',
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
                    description: 'User Profile ditemukan'
                ),
                new OA\Response(
                    response: 404,
                    description: 'User Profile tidak ditemukan'
                )
            ]
        )
    ]

    public function profile(int $id)
    {
        $user = User::findOrFail($id);
        $karyawan = Karyawan::where('nik', $user->nik)->firstOrFail();

        return response()->json([
            'id' => $user->id,
            'nik' => $user->nik,
            'username' => $user->username,
            'role' => $user->role,
            'is_active' => $user->is_active,

            'nama' => $karyawan->nama,
            'jenis_kelamin' => $karyawan->jenis_kelamin,
            'tempat_lahir' => $karyawan->tempat_lahir,
            'tanggal_lahir' => $karyawan->tanggal_lahir,
            'status' => $karyawan->status,
            'alamat' => $karyawan->alamat,
            'email' => $karyawan->email,
            'no_telp' => $karyawan->no_telp,
            'photo' => $karyawan->photo,
        ]);
    }
    #[OA\Put(
        path: '/api/users/{id}/profile',
        operationId: 'updateUserProfile',
        summary: 'Mengubah data user profile',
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
                        property: 'nama',
                        type: 'string',
                        example: 'Rita'
                    ),
                    new OA\Property(
                        property: 'jenis_kelamin',
                        type: 'string',
                        example: 'L'
                    ),
                    new OA\Property(
                        property: 'tempat_lahir',
                        type: 'string',
                        example: 'Jakarta'
                    ),
                    new OA\Property(
                        property: 'tanggal_lahir',
                        type: 'string',
                        format: 'date-time',
                        example: '1990-05-20 00:00:00'
                    ),
                    new OA\Property(
                        property: 'status',
                        type: 'string',
                        example: 'Kawin'
                    ),
                    new OA\Property(
                        property: 'alamat',
                        type: 'string',
                        example: 'Jakarta'
                    ),
                    new OA\Property(
                        property: 'email',
                        type: 'string',
                        format: 'email',
                        example: 'rita@gmail.com'
                    ),
                    new OA\Property(
                        property: 'no_telp',
                        type: 'string',
                        example: '0812345678'
                    ),
                    new OA\Property(
                        property: 'password',
                        type: 'string',
                        format: 'password',
                        example: 'password123'
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'User Profile berhasil diperbarui'
            ),
            new OA\Response(
                response: 404,
                description: 'User Profile tidak ditemukan'
            ),
            new OA\Response(
                response: 422,
                description: 'Validasi gagal'
            )
        ]
    )]

    public function updateProfile(Request $request, int $id)
    {
        $user = User::findOrFail($id);
        $karyawan = Karyawan::where('nik', $user->nik)->firstOrFail();
        $request->validate([
            'nama' => 'required|string|max:255',
            'jenis_kelamin' => 'required|string',
            'tempat_lahir' => 'nullable|string',
            'tanggal_lahir' => 'required|date',
            'status' => 'nullable|string|max:50',
            'alamat' => 'required|string',
            'email' => 'nullable|email',
            'no_telp' => 'nullable|string|max:20',
            'password' => 'nullable|string|min:6',
        ]);
        // Update data Karyawan
        $karyawan->nama = $request->nama;
        $karyawan->jenis_kelamin = $request->jenis_kelamin;
        $karyawan->tempat_lahir = $request->tempat_lahir;
        $karyawan->tanggal_lahir = $request->tanggal_lahir;
        $karyawan->status = $request->status;
        $karyawan->alamat = $request->alamat;
        $karyawan->email = $request->email;
        $karyawan->no_telp = $request->no_telp;
        $karyawan->save();

        // Update password User jika password diisi
        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
            $user->save();
        }

        return response()->json([
            'success' => true,
            'message' => 'Profile berhasil diperbarui',
        ]);
    }

    #[
        OA\Get(
            path: '/api/me',
            operationId: 'getUserLogin',
            summary: 'Menampilkan user yang login',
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
                    description: 'User Login ditemukan'
                ),
                new OA\Response(
                    response: 404,
                    description: 'User Login tidak ditemukan'
                )
            ]
        )
    ]
    public function me(): JsonResponse
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json([
                'message' => 'Unauthenticated',
            ], 401);
        }

        $karyawan = Karyawan::where('nik', $user->nik)->first();

        if (!$karyawan) {
            return response()->json([
                'message' => 'Data karyawan tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'data' => [
                'id' => $user->id,
                'nik' => $user->nik,
                'username' => $user->username,
                'role' => $user->role,
                'is_active' => $user->is_active,

                'nama' => $karyawan->nama,
                'jenis_kelamin' => $karyawan->jenis_kelamin,
                'tempat_lahir' => $karyawan->tempat_lahir,
                'tanggal_lahir' => $karyawan->tanggal_lahir,
                'status' => $karyawan->status,
                'alamat' => $karyawan->alamat,
                'email' => $karyawan->email,
                'no_telp' => $karyawan->no_telp,
                'photo' => $karyawan->photo,
            ],
        ]);
    }
}
