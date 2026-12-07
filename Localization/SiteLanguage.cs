using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.Net.Http.Headers;

namespace VisualizedAlgorithms.Localization;

/// <summary>
/// Decides which language a page is served in. English is the source language of every view;
/// the browser translates it with the dictionaries in wwwroot/js/locales. The server only picks
/// <c>lang</c>/<c>dir</c> on the html element (so there is no flash of the wrong direction) and
/// whether to ship an Arabic dictionary at all.
/// </summary>
public static class SiteLanguage
{
    /// <summary>Cookie written by wwwroot/js/i18n.js when the visitor picks a language.</summary>
    public const string CookieName = "vs-lang";

    public const string Default = "en";

    private static readonly string[] Supported = ["en", "ar"];

    public static bool IsRtl(string lang) => lang == "ar";

    /// <summary>The saved choice, else the visitor's most preferred supported browser language, else English.</summary>
    public static string Resolve(HttpRequest request)
    {
        if (request.Cookies.TryGetValue(CookieName, out var saved) && Array.IndexOf(Supported, saved) >= 0)
        {
            return saved;
        }

        var preferred = request.GetTypedHeaders().AcceptLanguage
            .OrderByDescending(item => item.Quality ?? 1.0);
        foreach (var item in preferred)
        {
            var primary = item.Value.Value?.Split('-')[0].ToLowerInvariant();
            if (primary is not null && Array.IndexOf(Supported, primary) >= 0)
            {
                return primary;
            }
        }

        return Default;
    }
}

/// <summary>
/// The same URL now has two possible bodies (English or Arabic chrome), so caches must key on
/// the inputs the language is chosen from.
/// </summary>
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public sealed class VaryOnLanguageAttribute : ActionFilterAttribute
{
    public override void OnResultExecuting(ResultExecutingContext context)
    {
        context.HttpContext.Response.Headers.Append(HeaderNames.Vary, "Cookie, Accept-Language");
    }
}
