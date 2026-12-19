# Landing page

The source for [codypotter.com](https://codypotter.com/). The site is plain HTML and CSS with Alpine.js for interactivity. Parcel bundles the static assets.

## Local development

Use Node.js 20, matching CI:

```sh
npm ci
npm start
```

Open the local URL printed by Parcel. To build the static site into `dist/`, run `npm run build`. Both commands fetch the public GitLab contribution calendar before running Parcel.

## Deployment

Pushing to `main` creates a version tag. Publishing a GitHub release triggers the deployment workflow, which builds the site and uploads it to S3. CloudFront serves the live site.
