<?php

namespace Database\Seeders;

use App\Models\Item;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //untuk membua sebuah data
       // Item::create([
         //   'item_name' => 'Televisi',
           // 'brand' => 'Poytron',
            //'notes' => 'TV 27 Inchi',
        //]);

        Item::factory(100)->create();
    }
}
