export default async function handler(req, res) {
  const { code } = req.query;

  if (!code) {
    return res.status(400).json({ error: "Thiếu code từ Facebook" });
  }

  const APP_ID = process.env.FB_APP_ID;
  const APP_SECRET = process.env.FB_APP_SECRET;
  const REDIRECT_URI = process.env.FB_REDIRECT_URI;

  try {
    const tokenRes = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token?client_id=${APP_ID}&redirect_uri=${REDIRECT_URI}&client_secret=${APP_SECRET}&code=${code}`
    );

    const tokenData = await tokenRes.json();

    return res.status(200).json(tokenData);
  } catch (err) {
    return res.status(500).json({ error: "Lỗi lấy access token" });
  }
}