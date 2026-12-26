# Christopher Campbell’s portfolio

A Gatsby portfolio for remote AI development, data engineering, and consulting work. This edition adapts Brittany Chiang’s [v4 design](https://github.com/bchiang7/v4) at commit `539cef0bf60cad438499a69d76dba2c27cc16c9a`. It uses the v4 navy and mint palette and section-based homepage with Christopher’s projects, Georgia Tech research, contact details, and data surface illustration. The design credit links to [Brittany Chiang](https://brittanychiang.com/). Keep the credit and MIT license with your copy.

## Publish the downloaded version

1. Unzip the download in Finder and open the **christopher-portfolio** folder.
2. Sign in to the Netlify account that should own your site, then open [Netlify Drop](https://app.netlify.com/drop).
3. Drag the **public** folder onto the drop area. It contains the production homepage and all the files it needs.
4. Open the assigned `.netlify.app` URL. Check the project links and the **Email Christopher** button before sharing it with recruiters. The button uses the email from your résumé.
5. To update this same site manually, build your changes and drop the new **public** folder on the existing site's **Deploys** page.

## Edit and preview on a Mac

Open Terminal in the extracted **christopher-portfolio** folder. With Node.js 24 and npm installed, run the commands below. If you use nvm, run `nvm install` and `nvm use` in this folder first. The included `.nvmrc` selects Node 24.

```sh
npm ci
npm start
```

Open [the local preview](http://localhost:8000). Saving edits refreshes the development preview. To stop it, press Control+C in Terminal.

| What you want to change | File |
| --- | --- |
| Intro and GitHub profile link | `src/components/sections/hero.js` |
| AI and data projects, descriptions and repository links | `src/components/sections/projects.js` |
| Georgia Tech research | `src/components/sections/research.js` |
| Work experience and rebate chart example | `src/components/sections/experience.js` |
| Contact email and role preferences | `src/components/sections/contact.js` |
| Colors, typography, and layout | `src/styles/portfolio.css` |
| Browser title and search description | `gatsby-config.js` |

To rebuild the **public** folder and check the production output locally, run the commands below. The production preview opens at [localhost:9000](http://localhost:9000).

```sh
npm run build
npm run serve
```

## Keep Brittany’s Git history and deploy changes from GitHub

This ZIP includes the personalized source as ordinary files and as a small Git bundle. The bundle adds the complete personalization commit on top of the original v4 commit. Use these steps once if you want your GitHub repository to keep the original design’s history. A fresh clone keeps your other projects untouched.

1. On GitHub, [fork Brittany’s v4 repository](https://github.com/bchiang7/v4/fork). Select **ChrisGCampbell** as owner and name the new repository **engineering-portfolio**. If that name is already taken, choose an unused name and substitute it in the clone URL below.
2. Open Terminal in the extracted **christopher-portfolio** folder and run the commands below. These create a separate **portfolio-fork** folder beside the download, then publish a new branch to your fork. GitHub may prompt you to sign in for the push.

```sh
git clone https://github.com/ChrisGCampbell/engineering-portfolio.git ../portfolio-fork
cd ../portfolio-fork
git fetch ../christopher-portfolio/portfolio-update.bundle refs/heads/portfolio
git switch -c portfolio FETCH_HEAD
git push -u origin portfolio
```

3. For your first Netlify deployment from Git, choose **Add new project → Import an existing project → GitHub**. Authorize access to the fork, select **engineering-portfolio**, and choose **portfolio** as the production branch. If you already published with Drop, open that existing project’s **Project configuration → Developer settings → Continuous deployment → Repository** and link the repository there to keep its URL.
4. Use the settings below and start the deployment. Netlify reads the build settings from `netlify.toml`.

| Setting | Value |
| --- | --- |
| Production branch | `portfolio` |
| Base directory | Leave blank |
| Build command | `npm run build` |
| Publish directory | `public` |
| Node version | `24` |

For later edits, work inside **portfolio-fork** on the **portfolio** branch. Commit and push your changes. Netlify rebuilds the site on pushes to the connected production branch.

[Netlify’s Gatsby guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/gatsby/) · [Netlify’s publishing guide](https://docs.netlify.com/start/choose-your-path/)
