import extensions from "../../../data/extensions.json";

export default async function handler(req, res) {
  const ext = extensions.find(e => e.id === req.query.id);
  if (!ext) return res.status(404).send("Not found");

  const r = await fetch(
    `https://api.github.com/repos/${ext.repo}/releases`,
    {
      headers: {
        Accept: "application/vnd.github+json"
      }
    }
  );

  const releases = await r.json();

  const release = releases.find(r =>
    r.assets?.some(a => a.name === ext.asset_name)
  );

  if (!release) return res.status(404).send("No release");

  const asset = release.assets.find(a => a.name === ext.asset_name);

  res.redirect(asset.browser_download_url);
}
