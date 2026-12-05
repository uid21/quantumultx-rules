// uid21: QX request-header adapter.
// QX request-header: remove conditional caching header, keep every other header.
const headers = Object.assign({}, $request.headers || {});
let removed = 0;
for (const key of Object.keys(headers)) {
  if (key.toLowerCase() === "if-none-match") { delete headers[key]; removed++; }
}
console.log("Spotify QX: If-None-Match removed=" + removed);
$done({headers});
