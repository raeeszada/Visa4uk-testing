# Visa4 UK – Frontend (React + TypeScript + Vite)

## Run
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist

## Structure
src/
  context/ThemeContext.tsx   dark/light theme (saved in localStorage, dark by default)
  data/countries.ts          all countries, prices (£), processing days
  components/                Navbar, Hero, CountryCard, CountrySection, HowItWorks, FAQ, Footer, ChatButton
  pages/                     Home, Countries, CountryDetail, Services, Eligibility, Track, Apply, Contact, NotFound
  styles.css                 theme colours are CSS variables at the top

Apply / Track / Contact forms are demo only – connect them to your backend API.
