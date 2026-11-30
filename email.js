// Builds the mailto links at load time so the address never appears in the
// HTML source that spam bots scrape. Parts are stored reversed in data-u / data-d.
(function () {
    var rev = function (s) { return s.split('').reverse().join(''); };
    var links = document.querySelectorAll('a.js-email');
    for (var i = 0; i < links.length; i++) {
        var a = links[i];
        a.href = 'mailto:' + rev(a.getAttribute('data-u')) + '@' + rev(a.getAttribute('data-d'));
    }
})();
