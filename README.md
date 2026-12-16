# Our Cozy Shop — GitHub Pages website

A complete static, mobile-friendly website for Our Cozy Shop with four brand pages and WhatsApp ordering.

## Pages
- index.html — Home
- papernest.html — PaperNest catalogue
- pali-collection.html — Pali Collection catalogue
- cuddle-cub.html — Cuddle Cub
- choco-bliss.html — Choco Bliss
- about.html
- contact.html

## Upload to GitHub Pages
1. Create a new public repository on GitHub.
2. Upload all files (keep the `assets` folder).
3. Go to Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select the `main` branch and `/ (root)` folder, then Save.
6. Wait up to 10 minutes. Your site opens at `https://USERNAME.github.io/REPOSITORY/`.

## Connect OurCozyShop.in from GoDaddy
In GitHub: Settings > Pages > Custom domain, enter `www.ourcozyshop.in` and Save. Then in GoDaddy DNS add:
- CNAME record: host `www`, value `USERNAME.github.io`
- A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153

Enable Enforce HTTPS after DNS is verified.

## WhatsApp
All order buttons use wa.me/919312036860. The number is not displayed as text anywhere on the site. To change it, search for `919312036860` in the HTML files.

## Product prices
Prices are per unit as provided. Choco Bliss prices are the approved list supplied. Availability and delivery charges should be confirmed on WhatsApp.
