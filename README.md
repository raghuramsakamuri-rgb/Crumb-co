# Crumb & Co. — Bakery Website

A simple, responsive website for **Crumb & Co.**, a fictional neighbourhood bakery and café in Indiranagar, Bangalore. I built it for the IIM Bangalore Website Development project.

> **Note:** Crumb & Co. is a fictional business. The phone number, WhatsApp number, email, social media links and map location are placeholders for academic purposes.

## Pages

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | Hero, introduction, favourite products, about snippet, hours and location |
| About | `about.html` | The bakery's story, values and photographs |
| Menu | `menu.html` | 12 items in 4 categories, each with an image, description and price, plus a category filter |
| Gallery | `gallery.html` | Image grid of baked goods, coffee and the interior |
| Contact | `contact.html` | Contact details, WhatsApp button, enquiry form and map |
| 404 | `404.html` | Page-not-found page, which GitHub Pages shows automatically |

## Folder structure

```
crumb-and-co/
├── index.html
├── about.html
├── menu.html
├── gallery.html
├── contact.html
├── 404.html
├── css/
│   └── style.css      ← all styles (colours and fonts set as variables at the top)
├── js/
│   └── main.js        ← mobile menu, menu filter, form validation
├── images/
│   └── favicon.svg
├── robots.txt
└── .nojekyll
```

## Technology

- HTML5, CSS3 and plain JavaScript. There are no frameworks or build tools.
- Fonts from Google Fonts: Cormorant Garamond for headings and Karla for body text.
- Photos are royalty-free images from [Unsplash](https://unsplash.com/license), loaded from Unsplash's image CDN at the right size.
- The map is a Google Maps embed and needs no API key.

## Connecting the contact form

GitHub Pages only hosts static files, so it cannot process form submissions itself. Until a form service is connected, the form checks the input and shows a message saying it is a demo.

To receive real messages by email with **Formspree** (free plan):

1. Sign up at https://formspree.io and create a new form.
2. Copy the endpoint URL. It looks like `https://formspree.io/f/abcdwxyz`.
3. Open `js/main.js` and paste it into the first setting:
   ```js
   const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
   ```
4. Commit and push. The form now sends submissions to your email. The first submission asks you to confirm your address.

Other services that work the same way include Getform, Web3Forms and Netlify Forms (Netlify Forms only works if the site is hosted on Netlify).

## Publishing on GitHub Pages

### 1. Create the repository
1. Sign in to GitHub and click **New repository**.
2. Name it `Crumb-co`, set it to **Public**, and click **Create repository**.

### 2. Upload the files
**Option A: in the browser**
- On the new repository page, click **uploading an existing file**.
- Drag in everything **inside** the `crumb-and-co` folder, not the folder itself. Then click **Commit changes**.

**Option B: from the terminal**
```bash
cd crumb-and-co
git init
git add .
git commit -m "Crumb & Co. bakery website"
git branch -M main
git remote add origin https://github.com/raghuramsakamuri-rgb/Crumb-co.git
git push -u origin main
```

### 3. Turn on GitHub Pages
1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Source: Deploy from a branch**.
3. Select the branch **main** and the folder **/ (root)**, then click **Save**.
4. Wait 1–2 minutes and refresh. The site will be live at:
   `https://raghuramsakamuri-rgb.github.io/Crumb-co/`

### 4. Updating the site
Edit the files, then commit and push again (or upload the changed files). GitHub Pages redeploys automatically.

## Running it locally
Open `index.html` directly in a browser, or start a simple local server:
```bash
cd crumb-and-co
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Testing checklist
- [x] All navigation links work on every page
- [x] The layout works on mobile (375 px), tablet and desktop, with no sideways scrolling
- [x] The menu filter shows each category, and links such as `menu.html#cookies` open that category directly
- [x] The contact form shows errors for empty or invalid fields
- [x] Phone, email and WhatsApp links open the right apps
- [x] No JavaScript errors in the console
