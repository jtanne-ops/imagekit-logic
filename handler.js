function handler(url, urlPrefix, context) {
    // Intercepte /b2b-export/chemin/image.jpg/NOM_FINAL.jpg
    const match = url.match(/\/b2b-export\/(.*)\/[^\/]+(\?.*)?$/);
    if (match) {
        return { url: urlPrefix + "/" + match[1] + (match[2] || "") };
    }
    return { url: url };
}
