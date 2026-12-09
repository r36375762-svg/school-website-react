# ABC Public School Website

A responsive static school website built with React, React Router and Vite.

## Requirements
- Node.js (LTS recommended)
- npm

## Run the project
1. Extract the ZIP file.
2. Open a terminal in the `school-website-react` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local address printed in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Pages
- Home
- About
- Academics
- Facilities
- Gallery
- Contact

## Images
The `src/assets` folder contains locally included SVG illustrations. The website does not depend on external image downloads. Replace these sample illustrations with your school's own approved photos when ready.

## Important notes
- This is a static frontend project. Node.js runs the Vite development/build tools; there is no Express server or database.
- The contact form demonstrates client-side form handling only. It does not send or store messages. Connect a backend or form service to receive enquiries.
- Replace the sample school name, address, phone number and email with the correct details before publishing.
