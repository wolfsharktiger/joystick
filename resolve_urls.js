const https = require('https');

const products = [
    "Ks6wd1Zyf1o",
    "E-0ON3VGrBc",
    "wvnsD6ik-hk",
    "1-nx1QR5dTE",
    "XMc1jdoAeD8",
    "5TbhW1YFWuU",
    "cZrKsE7IkWk",
    "QHOp95V_zqQ",
    "WYZhUYz_tAU",
    "4lf8mVuZESQ",
    "mpXYZkv9rLQ",
    "Hh8Gx8Uy6CA",
    "Q8WkGgMR-Kg",
    "OOXYSI2c9PY",
    "EMzhgIxjPgI",
    "MJO4z7z-uQY",
    "N2058Yn7BRo",
    "qMi4L1sCcM8",
    "ooj5VfXq5o8",
    "rbbUG5fR9pM",
    "JIHm_hrK-FI",
    "AFrqidXJdOg",
    "hm4wlYznE-s",
    "ATacbkIlw9U"
];

const resolve = (id) => {
    return new Promise((resolve) => {
        const url = `https://unsplash.com/photos/${id}/download?force=true`;
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36'
            }
        };
        https.get(url, options, (res) => {
            // The location header field is the redirect URL
            if (res.statusCode === 302 && res.headers.location) {
                // remove query params for clean ID-based source, or keep them?
                // Unsplash source usually has 'ixlib', etc.
                // Let's keep the base up to the query params to be safe, or just use the whole thing.
                // The redirect URL is valid signed URL.
                // Actually, let's just grab the base path which is typically photo-{LONG_ID}
                const fullUrl = res.headers.location;
                // Clean it up to allow our own sizing params or keep generic?
                // Unsplash API returns a URL with `ixid` and params.
                // We can append `&w=800&q=80` to it.
                resolve({ id, url: fullUrl });
            } else {
                console.log(`Failed to resolve ${id}: ${res.statusCode}`);
                resolve({ id, url: null });
            }
        }).on('error', (e) => {
            console.error(e);
            resolve({ id, url: null });
        });
    });
};

const run = async () => {
    console.log("Resolving URLs...");
    const results = await Promise.all(products.map(resolve));
    console.log(JSON.stringify(results, null, 2));
};

run();
