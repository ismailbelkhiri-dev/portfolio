<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>

<xsl:template match="/">
<html lang="en">
<head>
    <meta charset="UTF-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Sitemap — Ismail Belkhiri</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Arial, sans-serif;
            background: #1f242d;
            color: #fff;
            padding: 4rem 6% 6rem;
        }
        .wrap { max-width: 900px; margin: 0 auto; }
        h1 {
            font-size: 2rem;
            margin-bottom: .4rem;
            background: linear-gradient(120deg, #ffd900 0%, #ffac00 35%, #a855f7 70%, #761cca 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            display: inline-block;
        }
        .subtitle {
            color: rgba(255,255,255,0.55);
            font-size: .95rem;
            margin-bottom: 2.4rem;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            background: #323946;
            border-radius: 12px;
            overflow: hidden;
        }
        th {
            text-align: left;
            font-size: .8rem;
            text-transform: uppercase;
            letter-spacing: .06em;
            color: #ffd900;
            padding: 1rem 1.2rem;
            border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        td {
            padding: 1rem 1.2rem;
            font-size: .9rem;
            border-bottom: 1px solid rgba(255,255,255,0.06);
            vertical-align: top;
        }
        tr:last-child td { border-bottom: none; }
        a { color: #fff; text-decoration: none; }
        a:hover { color: #ffd900; }
        .badge {
            display: inline-block;
            font-size: .75rem;
            font-weight: 600;
            padding: .2rem .7rem;
            border-radius: 10rem;
            background: rgba(118,28,202,0.2);
            color: #c893f5;
        }
        .imgs { margin-top: .5rem; }
        .imgs a {
            display: inline-block;
            font-size: .8rem;
            color: rgba(255,255,255,0.55);
            margin-right: .8rem;
        }
        .imgs a:hover { color: #ffd900; }
        footer {
            text-align: center;
            margin-top: 2.4rem;
            font-size: .8rem;
            color: rgba(255,255,255,0.35);
        }
    </style>
</head>
<body>
    <div class="wrap">
        <h1>XML Sitemap</h1>
        <p class="subtitle">
            <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URL(s) — generated for search engine crawlers, viewable here for humans too.
        </p>
        <table>
            <tr>
                <th>URL</th>
                <th>Last Modified</th>
                <th>Change Freq</th>
                <th>Priority</th>
            </tr>
            <xsl:for-each select="sitemap:urlset/sitemap:url">
            <tr>
                <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                    <xsl:if test="image:image">
                        <div class="imgs">
                            <xsl:for-each select="image:image">
                                <a href="{image:loc}" target="_blank"><xsl:value-of select="image:title"/></a>
                            </xsl:for-each>
                        </div>
                    </xsl:if>
                </td>
                <td><xsl:value-of select="sitemap:lastmod"/></td>
                <td><span class="badge"><xsl:value-of select="sitemap:changefreq"/></span></td>
                <td><xsl:value-of select="sitemap:priority"/></td>
            </tr>
            </xsl:for-each>
        </table>
        <footer>ismailbelkhiri.me</footer>
    </div>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
