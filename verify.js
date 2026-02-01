let codes = global.codes || [];
global.codes = codes;

export default function handler(req, res) {
  const { code } = req.query;

  if (!code) {
    return res.status(400).json({ success: false });
  }

  const index = codes.indexOf(code);

  if (index === -1) {
    return res.status(200).json({ valid: false });
  }

  // remove code after use
  codes.splice(index, 1);

  return res.status(200).json({
    valid: true,
    reward: 100
  });
}