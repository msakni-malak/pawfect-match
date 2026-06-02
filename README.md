# 🐾 Pawfect Match

> *Every paw has a story — help write their happy ending.*

A pet adoption website where users can browse cats and dogs available for adoption, submit adoption requests, and manage them. Built as my first ever web project.

---

## 📸 Preview

![Preview](images/image.png)

---

## ✨ Features

- 🐱 **Browse cats & dogs** — dedicated pages for each with pet cards, age, and gender info
- 📋 **Adoption requests** — submit a request directly from any pet's card via a modal form
- ✏️ **Manage requests (CRUD)** — view, edit, and delete your submitted adoption requests
- 📱 **Responsive design** — mobile-friendly layout with a hamburger menu
- 🎠 **Auto-scrolling carousel** — smooth infinite image carousel on the homepage
- 💌 **Contact & Donate pages** — reach out or support the shelter
- 💾 **Persistent data** — adoption requests saved in localStorage, no backend needed

---

## 🛠️ Built With

- **HTML5**
- **CSS3**
- **Vanilla JavaScript**
- **Tailwind CSS** (via CDN)

---

## 📁 Project Structure

```
web project/
├── index.html        # Homepage
├── cat.html          # Cats available for adoption
├── dog.html          # Dogs available for adoption
├── contact.html      # Contact form
├── donate.html       # Donation page
├── crud.html         # Manage adoption requests
├── main.js           # Adoption form logic & nav behavior
├── crud.js           # CRUD operations for requests
├── style.css         # Custom styles (carousel animation)
└── images/           # All pet and UI images
```

---

## 🚀 Getting Started

No installation or server needed — this is a pure frontend project.

1. Clone the repository:
   ```bash
   git clone https://github.com/msakni-malak/pawfect-match.git
   ```
2. Open `index.html` in your browser.

That's it! 🎉

---

## 💡 How It Works

1. Browse the **Cats** or **Dogs** page and click **"Adopt Me 🐾"** on any pet card
2. Fill in your name and an optional message in the modal that appears
3. Your request is saved to **localStorage**
4. A floating paw button appears — click it to go to the **requests manager**
5. From there you can **edit** or **delete** any of your requests

---

## 🔮 Potential Future Improvements

- Add an `about.html` page
- Replace `alert()` dialogs with styled toast notifications
- Add a confirmation step before deleting a request
- Optimize image sizes for faster loading
- Add more pets!

---

## 👩‍💻 Author

Made with 🧡 by **MALEK MSEKNI** — my first web project!

- GitHub: [@msakni-malak](https://github.com/msakni-malak)

---

*Adopt, don't shop!* 🐾