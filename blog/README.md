# Add a blog post

Create a folder in `blog/` named for the post, such as `first-post`. Save this template as `index.html` in that folder and replace the sample title, date, and text.

```html
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Post title | Mahdieh Heidaripour</title>
    <link rel="stylesheet" href="../../site-pages.css">
</head>
<body>
    <main>
        <nav class="page-nav" aria-label="Page navigation">
            <a href="../index.html">All posts</a>
        </nav>
        <article>
            <h1>Post title</h1>
            <p class="entry-meta"><time datetime="2026-12-17">December 17, 2026</time></p>
            <p>Write the opening paragraph here.</p>
        </article>
    </main>
</body>
</html>
```

For the first post, replace the empty-state paragraph in `blog/index.html` with this list. Add subsequent posts as new list items, newest first.

```html
<ul class="archive-list">
    <li>
        <a href="first-post/index.html">
            <span class="archive-title">Post title</span>
            <time class="entry-meta" datetime="2026-12-17">December 17, 2026</time>
        </a>
    </li>
</ul>
```

Open the blog index locally to preview the link and post. Commit both files and push to publish.
