import extensions from "../../data/extensions.json";

export default function handler(req, res) {
  res.status(200).json(extensions);
}
