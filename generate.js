let codes = global.codes || [];
global.codes = codes;

export default function handler(req, res) {
  const code =
    "SULAV-" + Math.random().toString(36).substr(2, 8).toUpperCase();

  codes.push(code);

  res.status(200).json({
    success: true,
    code: code
  });
}