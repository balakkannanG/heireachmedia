# Google Sitelinks Setup Guide

This guide will help you verify and submit your sitemap to Google Search Console to enable sitelinks in Google Search results.

## What Was Set Up ✅

1. **Dynamic XML Sitemap** (`app/sitemap.ts`)
   - Auto-generates all your pages with priority levels
   - Accessible at: `https://www.heireachmedia.com/sitemap.xml`

2. **robots.txt** 
   - Guides search engines to your sitemap
   - Located in `public/robots.txt` and generated dynamically via `app/robots.ts`

3. **SEO Metadata**
   - Enhanced Open Graph tags (for social sharing)
   - Twitter Card support
   - Canonical URLs
   - JSON-LD Organization schema

4. **Structured Data Utilities** (`lib/utils/structuredData.ts`)
   - Helper functions for breadcrumbs
   - Service schema
   - FAQ schema
   - Sitelinks searchbox schema

## Next Steps 📋

### 1. Add Your Logo to Structured Data (Optional but Recommended)
Update `app/layout.tsx` and add to the organizationSchema:
```typescript
image: "https://www.heireachmedia.com/logo.png",
logo: {
  "@type": "ImageObject",
  url: "https://www.heireachmedia.com/logo.png",
  width: 256,
  height: 256,
}
```

### 2. Deploy Your Website
Ensure your website is deployed to production before submitting to Google.

```bash
npm run build
npm run start
```

### 3. Submit to Google Search Console

#### Step 1: Go to Google Search Console
- Visit: https://search.google.com/search-console
- Sign in with your Google account

#### Step 2: Add Property
- Click "Add property"
- Enter: `https://www.heireachmedia.com`
- Choose "URL prefix" option
- Click Continue

#### Step 3: Verify Your Site
Google will ask you to verify ownership. Choose one method:
- **HTML file upload** (easiest)
- HTML tag
- Google Analytics
- Google Tag Manager
- Domain name provider

#### Step 4: Submit Sitemap
- Once verified, go to "Sitemaps" in the left menu
- Click "Add/test sitemap"
- Enter: `sitemap.xml`
- Click Submit
- Wait for Google to crawl (can take 24-48 hours)

### 4. Request Sitelinks (Manual)
After your sitemap is indexed, you can help Google by:
- Ensuring each service page has a clear title
- Adding breadcrumb navigation
- Using `<h1>` tags correctly on each page

### 5. Monitor Performance
- Check "Coverage" to see indexed pages
- Check "Core Web Vitals" for performance
- Monitor "Search Results" to see when sitelinks appear

## Sitelinks Priority Order ⭐

Your pages are prioritized in this order:
1. **Home** (Priority: 1.0)
2. **Services** (Priority: 0.95)
3. **About Us** (Priority: 0.9)
4. **Let's Connect** (Priority: 0.85)
5. **Service Sub-pages** (Priority: 0.8)
   - Digital Marketing
   - E-commerce
   - Marketplace
   - Media Production
   - Web App Development
   - WhatsApp Marketing
6. **Careers** (Priority: 0.7)
7. **Privacy Policy & T&C** (Priority: 0.5)

## Testing Your Setup 🧪

### Check Sitemap
Visit: `https://www.heireachmedia.com/sitemap.xml`
You should see an XML file with all your pages.

### Check robots.txt
Visit: `https://www.heireachmedia.com/robots.txt`
Should show your robots configuration.

### Test Structured Data
- Visit: https://search.google.com/test/rich-results
- Paste your homepage URL
- Google will validate and show any errors

### Use Rich Results Test
- Test each page at: https://search.google.com/test/rich-results
- Ensures proper schema implementation

## Common Issues & Solutions

### Sitemap Not Updating
- Next.js caches sitemaps. After deployment, wait a few minutes
- Manually trigger a rebuild/redeployment if needed

### Pages Not Showing in Search Results
- Wait 2-4 weeks for initial indexing
- Check Google Search Console for crawl errors
- Ensure pages have unique, descriptive titles
- Add internal links pointing to important pages

### Sitelinks Not Appearing
- Sitelinks appear when Google has high confidence in your site
- They typically show after 3-6 months of good performance
- Usually appear when you rank in top 5 for your brand name
- Can't be directly requested but improve your SEO and structure

## Best Practices for Sitelinks ✨

1. **Clear Navigation**
   - Keep your main navigation clean
   - Services should be easily accessible

2. **Quality Content**
   - Each page should have substantial, unique content
   - Use descriptive headings and meta descriptions

3. **Page Titles**
   - Make titles descriptive and keyword-rich
   - Keep them under 60 characters

4. **Internal Linking**
   - Link important pages from your homepage
   - Use descriptive anchor text

5. **Performance**
   - Ensure fast load times (Core Web Vitals)
   - Mobile-friendly design

## Additional Resources

- Google Search Console Help: https://support.google.com/webmasters
- Structured Data Help: https://developers.google.com/search/docs/beginner/search-with-links
- Next.js SEO Best Practices: https://nextjs.org/learn/seo/introduction-to-seo

## Questions?

For more detailed Google Sitelinks documentation, visit:
https://developers.google.com/search/docs/appearance/sitelinks

---

✅ Setup Complete! Your site is now ready for Google Sitelinks.
