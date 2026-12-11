# Project rules

- Allow Lovable preview domain suffixes in the Vite development server while retaining the production subfolder base; preview requests use a different hostname and path from Hostinger.
- Resolve blog public media through the deployment-aware asset helper, including same-origin absolute URLs; uploaded root-based builds must not request images outside the clinic subfolder.
- Keep every image the site displays inside the project's public folder and render it through the deployment-aware asset helper; app data must not reference remote stock-photo, storage, or preview hosts.
- Do not force all remaining dependencies into one vendor chunk; shared React dependencies can otherwise create an initialization cycle in production.