<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Technology',
                'slug' => 'technology',
                'description' => 'Articles about latest technology trends'
            ],
            [
                'name' => 'Health & Wellness',
                'slug' => 'health-wellness',
                'description' => 'Health tips and wellness advice'
            ],
            [
                'name' => 'Travel',
                'slug' => 'travel',
                'description' => 'Travel guides and experiences'
            ],
            [
                'name' => 'Food & Recipes',
                'slug' => 'food-recipes',
                'description' => 'Delicious recipes and food reviews'
            ],
            [
                'name' => 'Lifestyle',
                'slug' => 'lifestyle',
                'description' => 'Lifestyle tips and personal development'
            ]
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}