<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class TransferLocalDataToTiDB extends Command
{
    protected $signature = 'db:transfer-to-tidb';

    protected $description = 'Transfer data users dan karyawans dari MySQL lokal ke TiDB';

    public function handle()
    {
        $source = DB::connection('mysql_local');
        $target = DB::connection('mysql');

        $this->info('==========================================');
        $this->info('TRANSFER MYSQL LOKAL → TiDB');
        $this->info('==========================================');

        try {
            // =====================================================
            // 1. CEK KONEKSI
            // =====================================================

            $source->getPdo();
            $target->getPdo();

            $this->info('✓ Koneksi MySQL lokal berhasil');
            $this->info('✓ Koneksi TiDB berhasil');

            // =====================================================
            // 2. AMBIL DATA USERS DARI MYSQL LOKAL
            // =====================================================

            $users = $source
                ->table('users')
                ->orderBy('id')
                ->get();

            $this->info("✓ Data users lokal: {$users->count()}");

            // =====================================================
            // 3. TRANSFER USERS KE TiDB
            // =====================================================

            foreach ($users as $user) {

                $target->table('users')->updateOrInsert(
                    [
                        'nik' => $user->nik,
                    ],
                    [
                        'id' => $user->id,
                        'username' => $user->username,
                        'password' => $user->password,
                        'role' => $user->role,
                        'is_active' => $user->is_active,
                        'last_login' => $user->last_login,
                        'created_at' => $user->created_at,
                        'updated_at' => $user->updated_at,
                    ]
                );

                $this->line("  Users: {$user->nik} - {$user->username}");
            }

            $this->info('✓ Semua users berhasil ditransfer');

            // =====================================================
            // 4. AMBIL DATA KARYAWANS DARI MYSQL LOKAL
            // =====================================================

            $karyawans = $source
                ->table('karyawans')
                ->orderBy('id')
                ->get();

            $this->info("✓ Data karyawans lokal: {$karyawans->count()}");

            // =====================================================
            // 5. TRANSFER KARYAWANS KE TiDB
            // =====================================================

            foreach ($karyawans as $karyawan) {

                $target->table('karyawans')->updateOrInsert(
                    [
                        'nik' => $karyawan->nik,
                    ],
                    [
                        'id' => $karyawan->id,
                        'nama' => $karyawan->nama,
                        'jenis_kelamin' => $karyawan->jenis_kelamin,
                        'tempat_lahir' => $karyawan->tempat_lahir,
                        'tanggal_lahir' => $karyawan->tanggal_lahir,
                        'status' => $karyawan->status,
                        'alamat' => $karyawan->alamat,
                        'email' => $karyawan->email,
                        'no_telp' => $karyawan->no_telp,
                        'photo' => $karyawan->photo,
                        'created_at' => $karyawan->created_at,
                        'updated_at' => $karyawan->updated_at,
                    ]
                );

                $this->line("  Karyawan: {$karyawan->nik} - {$karyawan->nama}");
            }

            $this->info('✓ Semua karyawans berhasil ditransfer');

            // =====================================================
            // 6. VERIFIKASI DATA DI TiDB
            // =====================================================

            $totalUsers = $target
                ->table('users')
                ->count();

            $totalKaryawans = $target
                ->table('karyawans')
                ->count();

            $this->info('');
            $this->info('==========================================');
            $this->info('HASIL TRANSFER');
            $this->info('==========================================');
            $this->info("Users di TiDB     : {$totalUsers}");
            $this->info("Karyawans di TiDB : {$totalKaryawans}");

            if (
                $totalUsers == $users->count() &&
                $totalKaryawans == $karyawans->count()
            ) {
                $this->info('');
                $this->info('✓ TRANSFER BERHASIL');
            } else {
                $this->warn('');
                $this->warn('⚠ Jumlah data tidak sama dengan sumber.');
            }

            return Command::SUCCESS;

        } catch (\Throwable $e) {

            $this->error('');
            $this->error('✗ TRANSFER GAGAL');
            $this->error($e->getMessage());

            return Command::FAILURE;
        }
    }
}
