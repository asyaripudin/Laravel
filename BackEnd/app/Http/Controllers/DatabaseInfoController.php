<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

use OpenApi\Attributes as OA;

class DatabaseInfoController extends Controller
{
    #[OA\Get(
        path: '/api/database-info',
        summary: 'Menampilkan sumber database API',
        description: 'Menampilkan koneksi, database, host, port, dan server database yang sedang digunakan.',
        tags: ['Database'],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Informasi database berhasil diperoleh',
                content: new OA\JsonContent(
                    type: 'object',
                    properties: [
                        new OA\Property(
                            property: 'success',
                            type: 'boolean',
                            example: true
                        ),
                        new OA\Property(
                            property: 'connection',
                            type: 'string',
                            example: 'mysql'
                        ),
                        new OA\Property(
                            property: 'database',
                            type: 'string',
                            example: 'webappdb'
                        ),
                        new OA\Property(
                            property: 'host',
                            type: 'string',
                            example: 'gateway01.ap-northeast-1.prod.aws.tidbcloud.com'
                        ),
                        new OA\Property(
                            property: 'port',
                            type: 'string',
                            example: '4000'
                        ),
                        new OA\Property(
                            property: 'server',
                            type: 'string',
                            example: 'TiDB Cloud'
                        )
                    ]
                )
            )
        ]
    )]
    public function index(): JsonResponse
    {
        $connection = DB::connection();

        $database = $connection->getDatabaseName();

        $config = config(
            'database.connections.' . config('database.default')
        );

        $host = $config['host'] ?? null;
        $port = $config['port'] ?? null;

        return response()->json([
            'success' => true,
            'connection' => config('database.default'),
            'database' => $database,
            'host' => $host,
            'port' => $port,
            'server' => $this->getServerName($host, $port),
        ]);
    }

    private function getServerName(?string $host, $port): string
    {
        if (
            str_contains($host ?? '', 'tidbcloud.com') ||
            (string) $port === '4000'
        ) {
            return 'TiDB Cloud';
        }

        if (
            $host === '127.0.0.1' ||
            $host === 'localhost'
        ) {
            return 'MySQL/MariaDB Local';
        }

        return 'Unknown';
    }
}
