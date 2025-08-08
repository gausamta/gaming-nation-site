Gaming Nation — Static Website
-------------------------------

Files included:
- index.html
- styles.css
- script.js
- logo.png (placeholder)
- hero-screenshot.png (placeholder)
- thumb1.jpg, thumb2.jpg, thumb3.jpg (placeholder thumbnails)
- README.txt (this file)

How to use:
1. Extract the zip into a folder.
2. Open index.html in your browser to view the site.
3. Replace placeholders:
   - In index.html and script.js, replace REPLACE_VIDEO_ID, REPLACE_VIDEO_ID_2, etc. with actual YouTube video IDs.
   - Replace channel link placeholders with your YouTube channel URL.
   - Replace images (logo.png, hero-screenshot.png, thumb1.jpg...) with your own images.
4. To collect emails, sign up for Formspree or Getform and set the form ACTION in index.html to their endpoint, then remove or adjust the fake submit JS.
5. To auto-fetch latest videos, you can use the YouTube Data API. That requires an API key and server-side code or client-side calls with proper quotas and CORS handling.

Quick customization examples:
- Open browser console and run:
  setChannelLinks('https://www.youtube.com/channel/REPLACE_WITH_CHANNEL','REPLACE_CHANNEL_ID','yourmail@example.com');

Hosting:
- You can host this for free on GitHub Pages, Netlify, or Vercel.
- For GitHub Pages: push to a new repo and enable Pages in repo settings.

If you want, I can:
- Replace placeholders with your real channel/videos if you give me the channel URL and video IDs.
- Create a GitHub Pages repo and push this site (I can give step-by-step commands).
- Design a custom logo and thumbnails.

Enjoy — and tell me which video IDs and channel URL to plug in and I will update the package for you.
