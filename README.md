# Shahd Elsayed — Portfolio

Personal portfolio for Shahd Elsayed, Advanced UI/UX Designer and Product Designer.

## Open the site

The page is `index.html`. It can be opened directly in a browser. A local server is only needed if you want the address to look like a website.

All wording, projects, services, packages, and contact details live in `js/data.js`. Ask for a change and it will be updated there.

## Add a real project image later

Project screens are placeholders on purpose. When a real screenshot is ready:

1. Put the image in `assets/images`.
2. In `js/data.js`, set that project's `image` to the file path, for example `assets/images/fakka.jpg`.
3. Set `imageAlt` to a short description of the screen.

Leave `image` as `""` to keep the placeholder. Leave `caseStudy` as `""` until a real link exists.

## Contact form

The form checks that the name, email, project type, and project details are filled in. It then opens the email app with the message ready. The message is not sent by the website. It is sent only when you press send in the email app.

## Packages

Prices and timelines are not listed. Each package says “Let's Discuss” or “Custom Quote”. Get Started jumps to the contact form and selects that package.
