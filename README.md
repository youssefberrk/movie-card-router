# 🎬 My Movie App (Updated)

A simple **React Movie App** built with **React-Bootstrap** that lets users:

- View a list of movies (cards with poster, description, and rating).
- Filter movies by **title** or **rating**.
- Add new movies dynamically.
- Click on a movie card to view a **larger poster image in a modal** (cinematic style).
- Navigate to a **Movie Details page** with description and trailer.

---

## 👀 Demo

[![mov.png](https://i.postimg.cc/k4YGt7Wy/mov.png)](https://postimg.cc/dkdwbPH7)

## ✨ Features

- **Movie Cards**: Each movie is displayed as a card with a poster, title, description, and rating.
- **Filter Component**: Filter movies by title or minimum rating.
- **Add Movie**: Add new movies to the list using a form.
- **Responsive Layout**: Cards adjust automatically on different screen sizes using React-Bootstrap Grid.
- **Cinematic Styling**: Custom background, cinematic fonts (`Cinzel`), and themed cards.
- **Modal Preview**: Click a movie card to open a modal and view its poster in larger size.
- **Routing & Movie Details Page**: Click **View Info** on any movie card to navigate to a dedicated page showing:
  - Movie title, description, rating
  - Embedded trailer video
  - Larger poster image

---

## 🛠️ Technologies Used

- [React](https://react.dev/) (Frontend framework)
- [React-Bootstrap](https://react-bootstrap.github.io/) (UI components & grid system)
- [Bootstrap](https://getbootstrap.com/) (Styling framework)
- [Google Fonts - Cinzel](https://fonts.google.com/specimen/Cinzel) (Cinema-style font)
- [React Router DOM](https://reactrouter.com/) (Client-side routing)

---

## 📂 Project Structure

```plaintext
src/
├── App.js          # Main component (manages movies, filters, and state)
├── MovieList.js    # Displays all movie cards
├── MovieCard.js    # Single movie card + modal preview
├── MovieInfo.js     # Movie Details page with trailer and description 
├── Filter.js       # Search and filter by title/rating + add movie form
└── index.js        # Entry point
```

## 🪶 Author

github.com/youssefberrk
