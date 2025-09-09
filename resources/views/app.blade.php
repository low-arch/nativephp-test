<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preload" href="{{ config('app.url') }}/storage/fonts/InterVariable.woff2" as="font" crossorigin=""
          type="font/woff2">
        <link rel="preload" href="{{ config('app.url') }}/storage/fonts/InterVariable-Italic.woff2" as="font" crossorigin=""
          type="font/woff2">

        <!-- Scripts -->
        @routes
        @vite(['resources/js/app.js', "resources/js/Pages/{$page['component']}.vue"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
