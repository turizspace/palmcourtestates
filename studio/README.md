Sanity Studio (optional)

This folder contains schema definitions for use with a Sanity v3 Studio. To run a studio locally:

1. Install the Sanity CLI: npm install -g @sanity/cli
2. In this folder run: sanity init --dataset production --project <your-project-id>
3. Copy the files in ./schemas into the studio project's schemas folder
4. Run the studio: sanity start

Schema files created: listing.ts, phase.ts
