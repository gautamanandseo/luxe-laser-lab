# Project rules

- Allow Lovable preview domain suffixes in the Vite development server while retaining the production subfolder base; preview requests use a different hostname and path from Hostinger.
- Resolve blog public media through the deployment-aware asset helper, including same-origin absolute URLs; uploaded root-based builds must not request images outside the clinic subfolder.