# AorB

**Can't decide? Ask.** AorB is a web app for everyday "A or B" decisions. Post two options, as
photos or words, and anyone can vote on which one you should pick.

> **A note on this repo:** I'm a product designer, and this capstone is about learning how to work
> with engineers on the frontend. This repo is my main work: turning my Figma designs into Angular
> components, building reusable pieces, and handling layout, styles and interactions. The backend
> ([aorb-api](https://github.com/Cdcc00/aorb-api)) isn't my focus, so most of it was written by
> Claude while I reviewed and tested it.

## What you can do

- **Vote without an account.** Pick A or B on any post. Results stay hidden until you vote, so
  other people's votes don't sway you. You can change your vote.
- **Sign up or log in** with email and password or with Google.
- **Ask a question.** Create a post with two options. Each option can be a photo, a short text, or both.
- **Manage your posts.** See all your questions and how they're doing in one table, and delete
  the ones you no longer need.

## What I'm practicing

| Skill | Where it shows up |
| --- | --- |
| Figma to code | Every screen and component is built from my Figma file |
| Design tokens | Figma variables (colors, spacing, radius, type) become Sass tokens that theme Bootstrap |
| Reusable components | One A/B card used in the feed and on the post page; shared buttons, inputs and table rows |
| Layout | Responsive layouts for desktop and mobile, with Bootstrap's grid and utilities |
| Interaction | Voting states, results reveal, form validation, image upload, loading and error states |
| Accessibility | Keyboard navigation, focus states, labels and WCAG AA color contrast |

## Built with

- **Angular 21** with standalone components and signals
- **TypeScript**
- **Bootstrap 5.3**, customized with my design tokens through Sass, plus **Bootstrap Icons**
- **Supabase Auth** for email and Google login
- **Inter** for type

## How it fits together

```
AorB (this repo, Angular)
   │  HTTP requests
   ▼
aorb-api (Express, hosted on Render)
   │
   ├─▶ Supabase Database: users, posts, options, votes
   └─▶ Supabase Storage: uploaded photos

AorB ──▶ Supabase Auth: sign up, log in, Google
```

The app talks to the API at `https://aorb-api.onrender.com`. Its endpoints are documented in the
[aorb-api README](https://github.com/Cdcc00/aorb-api#readme).

## Styles

Styles build up in layers, so a change in Figma only needs to change one place in code:

1. `src/styles/_tokens.scss`: design tokens copied from Figma variables
2. `src/styles/_bootstrap-theme.scss`: maps the tokens onto Bootstrap's variables, then imports Bootstrap
3. `src/styles.scss`: global styles and Bootstrap Icons
4. Each component's own `.scss` file for anything specific to it

## Pages

| Page | What it shows |
| --- | --- |
| Feed | Every question, newest first, as A/B cards you can vote on |
| Post | One question with its results |
| Log in / Sign up | Email and password, or Continue with Google; then choose a username |
| Ask | The form for a new question, with photo upload |
| My Posts | A table of your questions with vote counts, and delete |

## Running it

```bash
npm install
ng serve
```

Then open `http://localhost:4200`. The app uses the live API, so there's nothing else to run.
