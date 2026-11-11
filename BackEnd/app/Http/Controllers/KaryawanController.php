<?php

namespace App\Http\Controllers;

use Illuminate\Http\{JsonResponse, Request};
use Illuminate\Support\Facades\{Auth, DB, Hash, Log};

use App\Models\{Karyawan, User};
use OpenApi\Attributes as OA;

class KaryawanController extends Controller
{

    #[OA\Get(
        path: '/api/karyawans/list',
        summary: 'Menampilkan daftar karyawan aktif',
        tags: ['Karyawans'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Daftar karyawan'
            )
        ]
    )]
    public function index(): JsonResponse
    {
        $karyawans = Karyawan::whereHas('user', function ($query) {
            $query->where('is_active', true);
        })->get();

        /*
        $user = Auth::user();
        $role = $user->role;
        $username = $user->username;

        Log::info('GetKaryawan dipanggil', [
            'role' => $role,
            'username' => $username
        ]);

        return response()->json([
            'role' => $role,
            'username' => $username,
            'data' => $karyawans
        ]);
        */
        return response()->json([
            'data' => $karyawans
        ]);
    }

    #[OA\Post(
        path: '/api/karyawans/add',
        summary: 'Membuat karyawan baru',
        tags: ['Karyawans'],
        security: [['bearerAuth' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: [
                    'nik',
                    'nama',
                    'jenis_kelamin',
                    'tempat_lahir',
                    'tanggal_lahir',
                    'status',
                    'alamat',
                    'email',
                    'no_telp',
                    'photo'
                ],
                properties: [
                    new OA\Property(
                        property: 'nik',
                        type: 'string',
                        example: '2025000006'
                    ),
                    new OA\Property(
                        property: 'nama',
                        type: 'string',
                        example: 'string'
                    ),
                    new OA\Property(
                        property: 'jenis_kelamin',
                        type: 'string',
                        example: 'L'
                    ),
                    new OA\Property(
                        property: 'tempat_lahir',
                        type: 'string',
                        example: 'string'
                    ),
                    new OA\Property(
                        property: 'tanggal_lahir',
                        type: 'datetime',
                        example: '2026-09-30'
                    ),
                    new OA\Property(
                        property: 'status',
                        type: 'string',
                        example: 'Kawin'
                    ),
                    new OA\Property(
                        property: 'alamat',
                        type: 'string',
                        example: 'string'
                    ),
                    new OA\Property(
                        property: 'email',
                        type: 'string',
                        example: 'jhon.doe@example.com'
                    ),
                    new OA\Property(
                        property: 'no_telp',
                        type: 'string',
                        example: '0812345678'
                    ),
                    new OA\Property(
                        property: 'photo',
                        type: 'string',
                        example: '2026000006.jpg'
                    )

                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Karyawan berhasil dibuat'
            )
        ]
    )]
    public function store(Request $request): JsonResponse
    {
        $karyawan = Karyawan::create([
            'nik' => $request->nik,
            'nama' => $request->nama,
            'jenis_kelamin' => $request->jenis_kelamin,
            'tempat_lahir' => $request->tempat_lahir,
            'tanggal_lahir' => $request->tanggal_lahir,
            'status' => $request->status,
            'alamat' => $request->alamat,
            'email' => $request->email,
            'no_telp' => $request->no_telp,
            'photo' => $request->photo
        ]);
        return response()->json($karyawan, 201);
    }

    #[OA\Get(
        path: '/api/karyawans/{nik}',
        summary: 'Menampilkan Karyawan berdasarkan NIK',
        tags: ['Karyawans'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(
                name: 'nik',
                description: 'NIK karyawan',
                in: 'path',
                required: true,
                schema: new OA\Schema(type: 'string'),
                example: '2025000003'
            )
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Karyawan ditemukan'
            ),
            new OA\Response(
                response: 404,
                description: 'Karyawan tidak ditemukan'
            )
        ]
    )]
    public function show(string $nik): JsonResponse
    {
        $karyawan = Karyawan::where('nik', $nik)->first();

        if (!$karyawan) {
            return response()->json([
                'success' => false,
                'message' => 'Data karyawan tidak ditemukan dengan NIK: ' . $nik
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil ditemukan',
            'data' => $karyawan
        ], 200);
    }

    #[OA\Put(
        path: '/api/karyawans/update/{nik}',
        summary: 'Mengubah data karyawan',
        tags: ['Karyawans'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(
                name: 'nik',
                description: 'NIK karyawan',
                in: 'path',
                required: true,
                schema: new OA\Schema(type: 'string'),
                example: '2025000003'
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
                        format: 'date',
                        example: '1990-01-01'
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
                        example: ''
                    ),
                    new OA\Property(
                        property: 'no_telp',
                        type: 'string',
                        example: '0812345678'
                    ),
                    new OA\Property(
                        property: 'photo',
                        type: 'string',
                        example: ''
                    ),
                    new OA\Property(
                        property: 'password',
                        type: 'string',
                        format: 'password',
                        example: 'password baru'
                    ),
                    new OA\Property(
                        property: 'confirm_password',
                        type: 'string',
                        format: 'password',
                        example: 'password baru'
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Karyawan berhasil diperbarui'
            ),
            new OA\Response(
                response: 404,
                description: 'Karyawan tidak ditemukan'
            )
        ]
    )]


    public function update(Request $request, string $nik): JsonResponse
    {
        $karyawan = Karyawan::where('nik', $nik)->firstOrFail();

        $data = $request->only([
            'nama',
            'jenis_kelamin',
            'tempat_lahir',
            'tanggal_lahir',
            'status',
            'alamat',
            'email',
            'no_telp',
            'photo',
            'password'
        ]);

        DB::transaction(function () use ($karyawan, $data) {

            $password = $data['password'] ?? null;
            unset($data['password']);

            $karyawan->update($data);

            if (!empty($password)) {
                $user = User::where('nik', $karyawan->nik)->first();

                if (!$user) {
                    throw new \Exception(
                        'Akun User dengan NIK ' . $karyawan->nik . ' tidak ditemukan.'
                    );
                }

                $user->update([
                    'password' => Hash::make($password),
                ]);
            }
        });

        return response()->json([
            'message' => 'Data karyawan berhasil diupdate',
            'data' => $karyawan->fresh(),
        ]);
    }
}
